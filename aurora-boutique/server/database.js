import { createClient } from '@libsql/client'

let client
let schemaPromise

export function getDatabase() {
  const url = process.env.TURSO_DATABASE_URL
  const authToken = process.env.TURSO_AUTH_TOKEN
  if (!url || !authToken) throw new Error('BACKEND_NOT_CONFIGURED')
  client ??= createClient({ url, authToken })
  return client
}

export async function ensureDatabaseSchema() {
  if (!schemaPromise) {
    schemaPromise = getDatabase().batch([
      `CREATE TABLE IF NOT EXISTS products (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL,
        category TEXT NOT NULL,
        type TEXT NOT NULL CHECK (type IN ('roupa', 'acessorio', 'kit')),
        audience TEXT NOT NULL CHECK (audience IN ('feminino', 'masculino', 'unissex')),
        description TEXT NOT NULL DEFAULT '',
        image TEXT NOT NULL DEFAULT '',
        price_cents INTEGER NOT NULL CHECK (price_cents >= 0),
        stock INTEGER NOT NULL DEFAULT 0 CHECK (stock >= 0),
        sizes_json TEXT NOT NULL DEFAULT '[]',
        active INTEGER NOT NULL DEFAULT 1 CHECK (active IN (0, 1)),
        demo INTEGER NOT NULL DEFAULT 0 CHECK (demo IN (0, 1)),
        created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
        updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
      )`,
      'CREATE INDEX IF NOT EXISTS products_active_category_idx ON products (active, category)',
      `CREATE TABLE IF NOT EXISTS admin_login_attempts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        ip_hash TEXT NOT NULL,
        attempted_at INTEGER NOT NULL
      )`,
      'CREATE INDEX IF NOT EXISTS admin_login_attempts_ip_time_idx ON admin_login_attempts (ip_hash, attempted_at)'
    ])
  }
  try {
    await schemaPromise
  } catch (error) {
    schemaPromise = undefined
    throw error
  }
  return getDatabase()
}
