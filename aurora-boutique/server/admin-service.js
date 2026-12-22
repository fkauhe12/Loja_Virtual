import { createHmac, randomUUID, scryptSync, timingSafeEqual } from 'node:crypto'
import { ensureDatabaseSchema } from './database.js'

const SESSION_COOKIE = 'gm_admin_session'
const SESSION_DURATION_SECONDS = 8 * 60 * 60
const LOGIN_WINDOW_SECONDS = 15 * 60
const LOGIN_LIMIT = 5

function json(data, status = 200, headers = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store', ...headers }
  })
}

function configurationReady() {
  return Boolean(process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD_HASH && process.env.ADMIN_SESSION_SECRET && process.env.TURSO_DATABASE_URL && process.env.TURSO_AUTH_TOKEN && Buffer.byteLength(process.env.ADMIN_SESSION_SECRET || '') >= 32)
}

function passwordMatches(password, storedHash) {
  const [algorithm, saltText, keyText] = (storedHash || '').split('$')
  if (algorithm !== 'scrypt' || !saltText || !keyText) return false
  try {
    const salt = Buffer.from(saltText, 'base64url')
    const expected = Buffer.from(keyText, 'base64url')
    const actual = scryptSync(password, salt, expected.length)
    return expected.length === actual.length && timingSafeEqual(expected, actual)
  } catch {
    return false
  }
}

function sessionToken(email) {
  const payload = Buffer.from(JSON.stringify({ email, expires: Date.now() + SESSION_DURATION_SECONDS * 1000 })).toString('base64url')
  const signature = createHmac('sha256', process.env.ADMIN_SESSION_SECRET).update(payload).digest('base64url')
  return `${payload}.${signature}`
}

function readSession(request) {
  const cookieHeader = request.headers.get('cookie') || ''
  const value = cookieHeader.split(';').map(part => part.trim()).find(part => part.startsWith(`${SESSION_COOKIE}=`))?.slice(SESSION_COOKIE.length + 1)
  if (!value) return null
  const [payload, signature] = value.split('.')
  if (!payload || !signature) return null
  const expected = createHmac('sha256', process.env.ADMIN_SESSION_SECRET).update(payload).digest()
  const actual = Buffer.from(signature, 'base64url')
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual)) return null
  try {
    const session = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    return session.email === process.env.ADMIN_EMAIL && session.expires > Date.now() ? session : null
  } catch {
    return null
  }
}

function cookie(value, maxAge) {
  const secure = process.env.NODE_ENV === 'production' || process.env.VERCEL_ENV === 'production' ? '; Secure' : ''
  return `${SESSION_COOKIE}=${value}; HttpOnly; SameSite=Strict; Path=/api/admin; Max-Age=${maxAge}${secure}`
}

function sameOrigin(request) {
  const origin = request.headers.get('origin')
  return !origin || origin === new URL(request.url).origin
}

function ipHash(request) {
  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
  return createHmac('sha256', process.env.ADMIN_SESSION_SECRET).update(ip).digest('hex')
}

async function login(request) {
  if (!sameOrigin(request)) return json({ error: 'Origem inválida.' }, 403)
  const db = await ensureDatabaseSchema()
  const hashedIp = ipHash(request)
  const now = Math.floor(Date.now() / 1000)
  const attempts = await db.execute({
    sql: 'SELECT COUNT(*) AS count FROM admin_login_attempts WHERE ip_hash = ? AND attempted_at > ?',
    args: [hashedIp, now - LOGIN_WINDOW_SECONDS]
  })
  if (Number(attempts.rows[0]?.count || 0) >= LOGIN_LIMIT) return json({ error: 'Muitas tentativas. Aguarde 15 minutos e tente novamente.' }, 429)

  let body
  try { body = await request.json() } catch { return json({ error: 'Dados de acesso inválidos.' }, 400) }
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : ''
  const password = typeof body.password === 'string' ? body.password : ''
  const validEmail = email === process.env.ADMIN_EMAIL.trim().toLowerCase()
  const validPassword = password.length <= 1024 && passwordMatches(password, process.env.ADMIN_PASSWORD_HASH)
  if (!validEmail || !validPassword) {
    await db.execute({ sql: 'INSERT INTO admin_login_attempts (ip_hash, attempted_at) VALUES (?, ?)', args: [hashedIp, now] })
    await db.execute({ sql: 'DELETE FROM admin_login_attempts WHERE attempted_at < ?', args: [now - LOGIN_WINDOW_SECONDS] })
    return json({ error: 'E-mail ou senha incorretos.' }, 401)
  }

  await db.execute({ sql: 'DELETE FROM admin_login_attempts WHERE ip_hash = ?', args: [hashedIp] })
  return json({ authenticated: true }, 200, { 'Set-Cookie': cookie(sessionToken(process.env.ADMIN_EMAIL), SESSION_DURATION_SECONDS) })
}

function normalizeProduct(input) {
  if (!input || typeof input !== 'object') return null
  const name = typeof input.name === 'string' ? input.name.trim() : ''
  const category = typeof input.category === 'string' ? input.category.trim() : ''
  const type = input.type
  const audience = input.audience
  const description = typeof input.description === 'string' ? input.description.trim() : ''
  const image = typeof input.image === 'string' ? input.image.trim() : ''
  const price = Number(input.price)
  const stock = Number(input.stock)
  const sizes = Array.isArray(input.sizes) ? input.sizes.map(size => String(size).trim()).filter(Boolean).slice(0, 20) : []
  if (!name || name.length > 120 || !category || category.length > 60 || !image) return null
  if (!['roupa', 'acessorio', 'kit'].includes(type) || !['feminino', 'masculino', 'unissex'].includes(audience)) return null
  if (description.length > 2000 || !Number.isFinite(price) || price < 0 || price > 10000000) return null
  if (!Number.isInteger(stock) || stock < 0 || stock > 1000000) return null
  if (image && !/^https:\/\//i.test(image) && !/^\/images\//i.test(image)) return null
  return { name, category, type, audience, description, image, priceCents: Math.round(price * 100), stock, sizes, active: input.active !== false, demo: input.demo === true }
}

function productFromRow(row) {
  let sizes = []
  try { sizes = JSON.parse(row.sizes_json || '[]') } catch { /* Invalid legacy data renders with no sizes. */ }
  return {
    id: row.id,
    name: row.name,
    category: row.category,
    type: row.type,
    audience: row.audience,
    description: row.description,
    image: row.image,
    price: Number(row.price_cents) / 100,
    stock: Number(row.stock),
    sizes,
    active: Boolean(row.active),
    demo: Boolean(row.demo)
  }
}

async function productsRoute(request, url) {
  if (!readSession(request)) return json({ error: 'Acesso não autorizado.' }, 401)
  const db = await ensureDatabaseSchema()
  if (request.method === 'GET') {
    const result = await db.execute('SELECT * FROM products ORDER BY updated_at DESC, name COLLATE NOCASE')
    return json({ products: result.rows.map(productFromRow) })
  }
  if (!sameOrigin(request)) return json({ error: 'Origem inválida.' }, 403)
  const id = url.searchParams.get('id')
  if (request.method === 'DELETE') {
    if (!id) return json({ error: 'Identificador do produto ausente.' }, 400)
    await db.execute({ sql: 'DELETE FROM products WHERE id = ?', args: [id] })
    return json({ deleted: true })
  }
  let body
  try { body = await request.json() } catch { return json({ error: 'Dados inválidos.' }, 400) }
  const product = normalizeProduct(body)
  if (!product) return json({ error: 'Revise os campos e tente novamente.' }, 400)
  if (request.method === 'POST') {
    const productId = randomUUID()
    await db.execute({
      sql: 'INSERT INTO products (id, name, category, type, audience, description, image, price_cents, stock, sizes_json, active, demo) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      args: [productId, product.name, product.category, product.type, product.audience, product.description, product.image, product.priceCents, product.stock, JSON.stringify(product.sizes), Number(product.active), Number(product.demo)]
    })
    return json({ product: { ...product, id: productId, price: product.priceCents / 100 } }, 201)
  }
  if (request.method === 'PATCH') {
    if (!id) return json({ error: 'Identificador do produto ausente.' }, 400)
    const result = await db.execute({
      sql: 'UPDATE products SET name = ?, category = ?, type = ?, audience = ?, description = ?, image = ?, price_cents = ?, stock = ?, sizes_json = ?, active = ?, demo = ?, updated_at = CURRENT_TIMESTAMP WHERE id = ?',
      args: [product.name, product.category, product.type, product.audience, product.description, product.image, product.priceCents, product.stock, JSON.stringify(product.sizes), Number(product.active), Number(product.demo), id]
    })
    if (!result.rowsAffected) return json({ error: 'Produto não encontrado.' }, 404)
    return json({ product: { ...product, id, price: product.priceCents / 100 } })
  }
  return json({ error: 'Método não permitido.' }, 405, { Allow: 'GET, POST, PATCH, DELETE' })
}

export async function adminHandler(request) {
  const url = new URL(request.url)
  const action = url.searchParams.get('action') || 'session'
  try {
    if (action === 'logout' && request.method === 'POST') return json({ authenticated: false }, 200, { 'Set-Cookie': cookie('', 0) })
    if (!configurationReady()) return json({ error: 'O acesso administrativo ainda não foi configurado no servidor.', code: 'ADMIN_NOT_CONFIGURED' }, 503)
    if (action === 'login' && request.method === 'POST') return await login(request)
    if (action === 'session' && request.method === 'GET') return json({ authenticated: Boolean(readSession(request)) })
    if (action === 'products') return await productsRoute(request, url)
    return json({ error: 'Rota não encontrada.' }, 404)
  } catch (error) {
    const status = error?.message === 'BACKEND_NOT_CONFIGURED' ? 503 : 500
    return json({ error: status === 503 ? 'Banco de dados ainda não configurado.' : 'Não foi possível concluir a solicitação.' }, status)
  }
}
