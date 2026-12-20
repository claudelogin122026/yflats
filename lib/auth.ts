import 'server-only';
import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { getDB } from './db';

export const SESSION_COOKIE = 'yf_admin';
const SESSION_DAYS = 7;
const PBKDF2_ROUNDS = 100_000; // the most Cloudflare Workers allow
const MAX_FAILS = 8; // per email, per 15 minutes

export type Admin = { id: number; email: string; name: string };

const enc = new TextEncoder();
const toHex = (b: ArrayBuffer | Uint8Array) => [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
const fromHex = (h: string) => new Uint8Array(h.match(/.{2}/g)!.map((x) => parseInt(x, 16)));

export async function sha256(s: string) {
  return toHex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
}

export async function hashPassword(password: string, saltHex?: string) {
  const salt = saltHex ? fromHex(saltHex) : crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', enc.encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: PBKDF2_ROUNDS }, key, 256);
  return { hash: toHex(bits), salt: toHex(salt) };
}

function safeEqual(a: string, b: string) {
  if (a.length !== b.length) return false;
  let d = 0;
  for (let i = 0; i < a.length; i++) d |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return d === 0;
}

export function checkPasswordRules(password: string) {
  if (password.length < 10) return 'Use at least 10 characters for the password';
  if (password.length > 200) return 'That password is too long';
  return null;
}

export function normaliseEmail(e: unknown) {
  return String(e ?? '').trim().toLowerCase().slice(0, 200);
}

export async function adminCount() {
  const db = await getDB();
  const r = await db.prepare(`SELECT COUNT(*) AS n FROM admins`).first<{ n: number }>();
  return r?.n ?? 0;
}

export async function createAdmin(email: string, name: string, password: string) {
  const db = await getDB();
  const { hash, salt } = await hashPassword(password);
  const res = await db
    .prepare(`INSERT INTO admins (email, name, pw_hash, pw_salt, created_at) VALUES (?, ?, ?, ?, ?)`)
    .bind(email, name, hash, salt, Date.now())
    .run();
  return res.meta.last_row_id;
}

export async function setPassword(adminId: number, password: string) {
  const db = await getDB();
  const { hash, salt } = await hashPassword(password);
  await db.batch([
    db.prepare(`UPDATE admins SET pw_hash = ?, pw_salt = ? WHERE id = ?`).bind(hash, salt, adminId),
    db.prepare(`DELETE FROM sessions WHERE admin_id = ?`).bind(adminId),
  ]);
}

/** Checks an email and password. Returns the admin, 'locked' after too many failures, or null. */
export async function verifyLogin(email: string, password: string): Promise<Admin | 'locked' | null> {
  const db = await getDB();
  const since = Date.now() - 15 * 60_000;
  await db.prepare(`DELETE FROM login_attempts WHERE at < ?`).bind(since).run();
  const fails = await db.prepare(`SELECT COUNT(*) AS n FROM login_attempts WHERE email = ?`).bind(email).first<{ n: number }>();
  if ((fails?.n ?? 0) >= MAX_FAILS) return 'locked';
  const row = await db.prepare(`SELECT id, email, name, pw_hash, pw_salt FROM admins WHERE email = ?`).bind(email).first<Admin & { pw_hash: string; pw_salt: string }>();
  // Hash even when the email is unknown, so timing doesn't reveal which emails exist.
  const { hash } = await hashPassword(password, row?.pw_salt ?? '00000000000000000000000000000000');
  if (!row || !safeEqual(hash, row.pw_hash)) {
    await db.prepare(`INSERT INTO login_attempts (email, at) VALUES (?, ?)`).bind(email, Date.now()).run();
    return null;
  }
  await db.prepare(`DELETE FROM login_attempts WHERE email = ?`).bind(email).run();
  return { id: row.id, email: row.email, name: row.name };
}

export async function startSession(adminId: number) {
  const db = await getDB();
  const token = toHex(crypto.getRandomValues(new Uint8Array(32)));
  const expires = Date.now() + SESSION_DAYS * 86_400_000;
  await db.batch([
    db.prepare(`DELETE FROM sessions WHERE expires_at < ?`).bind(Date.now()),
    db.prepare(`INSERT INTO sessions (token_hash, admin_id, expires_at) VALUES (?, ?, ?)`).bind(await sha256(token), adminId, expires),
  ]);
  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, { httpOnly: true, secure: true, sameSite: 'lax', path: '/', expires: new Date(expires) });
}

export async function endSession() {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (token) {
    const db = await getDB();
    await db.prepare(`DELETE FROM sessions WHERE token_hash = ?`).bind(await sha256(token)).run();
  }
  jar.delete(SESSION_COOKIE);
}

/** The signed-in admin, or null. */
export async function getAdmin(): Promise<Admin | null> {
  const jar = await cookies();
  const token = jar.get(SESSION_COOKIE)?.value;
  if (!token || !/^[0-9a-f]{64}$/.test(token)) return null;
  const db = await getDB();
  return db
    .prepare(`SELECT a.id, a.email, a.name FROM sessions s JOIN admins a ON a.id = s.admin_id WHERE s.token_hash = ? AND s.expires_at > ?`)
    .bind(await sha256(token), Date.now())
    .first<Admin>();
}

/** For admin pages: the admin, or a redirect to the sign-in page. */
export async function requireAdminPage(): Promise<Admin> {
  const admin = await getAdmin();
  if (!admin) redirect('/admin/login');
  return admin;
}

/** Rejects requests sent from another site (a second guard on top of the SameSite cookie). */
export function sameOrigin(req: Request) {
  const origin = req.headers.get('origin');
  if (!origin) return req.method === 'GET';
  try {
    return new URL(origin).host === new URL(req.url).host || new URL(origin).host === req.headers.get('host');
  } catch {
    return false;
  }
}

/** For admin APIs: the admin, or a ready error response. */
export async function requireAdminApi(req: Request): Promise<Admin | Response> {
  if (!sameOrigin(req)) return Response.json({ ok: false, error: 'Bad origin' }, { status: 403 });
  const admin = await getAdmin();
  if (!admin) return Response.json({ ok: false, error: 'Please sign in again' }, { status: 401 });
  return admin;
}
