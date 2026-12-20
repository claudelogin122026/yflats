import 'server-only';
import { getCloudflareContext } from '@opennextjs/cloudflare';
import { properties as sampleProperties } from './properties';

// Minimal D1 types (the parts this app uses).
export interface D1Result<T> {
  results: T[];
  meta: { last_row_id: number; changes: number };
}
export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  first<T = Record<string, unknown>>(): Promise<T | null>;
  all<T = Record<string, unknown>>(): Promise<D1Result<T>>;
  run(): Promise<D1Result<unknown>>;
}
export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
  batch(statements: D1PreparedStatement[]): Promise<D1Result<unknown>[]>;
}

declare global {
  interface CloudflareEnv {
    DB: D1Database;
    ADMIN_SETUP_CODE?: string;
  }
}

const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS listings (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    slug TEXT UNIQUE NOT NULL,
    ref TEXT UNIQUE NOT NULL,
    published INTEGER NOT NULL DEFAULT 0,
    data TEXT NOT NULL,
    created_at INTEGER NOT NULL,
    updated_at INTEGER NOT NULL,
    published_at INTEGER
  )`,
  `CREATE TABLE IF NOT EXISTS photos (
    id TEXT PRIMARY KEY,
    listing_id INTEGER NOT NULL,
    position INTEGER NOT NULL,
    mime TEXT NOT NULL,
    bytes BLOB NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE INDEX IF NOT EXISTS photos_listing ON photos (listing_id, position)`,
  `CREATE TABLE IF NOT EXISTS enquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    kind TEXT NOT NULL,
    listing_ref TEXT,
    name TEXT,
    email TEXT,
    phone TEXT,
    message TEXT,
    details TEXT,
    status TEXT NOT NULL DEFAULT 'new',
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS admins (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    pw_hash TEXT NOT NULL,
    pw_salt TEXT NOT NULL,
    created_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS sessions (
    token_hash TEXT PRIMARY KEY,
    admin_id INTEGER NOT NULL,
    expires_at INTEGER NOT NULL
  )`,
  `CREATE TABLE IF NOT EXISTS login_attempts (email TEXT NOT NULL, at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS meta (key TEXT PRIMARY KEY, value TEXT)`,
];

let ready: Promise<void> | null = null;

async function setup(db: D1Database) {
  await db.batch(SCHEMA.map((sql) => db.prepare(sql)));
  const seeded = await db.prepare(`SELECT value FROM meta WHERE key = 'seeded'`).first<{ value: string }>();
  if (seeded) return;
  // First run: copy the sample listings in so the site isn't empty. Delete them from the admin area once real homes are listed.
  const now = Date.now();
  const stmts = sampleProperties.map((p) => {
    const created = now - p.addedDays * 86_400_000;
    const { slug, ref, photos: _photos, addedDays: _added, ...data } = p;
    return db
      .prepare(`INSERT OR IGNORE INTO listings (slug, ref, published, data, created_at, updated_at, published_at) VALUES (?, ?, 1, ?, ?, ?, ?)`)
      .bind(slug, ref, JSON.stringify(data), created, now, created);
  });
  stmts.push(db.prepare(`INSERT OR REPLACE INTO meta (key, value) VALUES ('seeded', ?)`).bind(String(now)));
  await db.batch(stmts);
}

export async function getEnv(): Promise<CloudflareEnv> {
  const { env } = await getCloudflareContext({ async: true });
  return env as CloudflareEnv;
}

/** The D1 database, with tables created on first use. */
export async function getDB(): Promise<D1Database> {
  const env = await getEnv();
  if (!env.DB) throw new Error('D1 binding "DB" is missing');
  if (!ready) {
    ready = setup(env.DB).catch((e) => {
      ready = null;
      throw e;
    });
  }
  await ready;
  return env.DB;
}
