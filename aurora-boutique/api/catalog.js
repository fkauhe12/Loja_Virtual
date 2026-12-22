import { ensureDatabaseSchema } from '../server/database.js'

export async function GET() {
  try {
    const db = await ensureDatabaseSchema()
    const result = await db.execute('SELECT * FROM products WHERE active = 1 ORDER BY updated_at DESC, name COLLATE NOCASE')
    const products = result.rows.map(row => {
      let sizes = []
      try { sizes = JSON.parse(row.sizes_json || '[]') } catch { /* Invalid legacy data renders with no sizes. */ }
      return { id: row.id, name: row.name, category: row.category, type: row.type, audience: row.audience, description: row.description, image: row.image, price: Number(row.price_cents) / 100, stock: Number(row.stock), sizes, demo: Boolean(row.demo) }
    })
    return Response.json({ products }, { headers: { 'Cache-Control': 's-maxage=30, stale-while-revalidate=60' } })
  } catch {
    return Response.json({ error: 'Catálogo remoto ainda não configurado.' }, { status: 503, headers: { 'Cache-Control': 'no-store' } })
  }
}
