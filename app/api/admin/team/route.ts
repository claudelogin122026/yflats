import { requireAdminApi, createAdmin, normaliseEmail, checkPasswordRules } from '@/lib/auth';
import { getDB } from '@/lib/db';
import { json, fail, readJson } from '@/lib/api';

// Adds a team member with a starting password, which they should change after signing in.
export async function POST(req: Request) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const body = await readJson(req);
  const email = normaliseEmail(body?.email);
  const name = String(body?.name ?? '').trim().slice(0, 80);
  const password = String(body?.password ?? '');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('Enter a valid email');
  if (!name) return fail('Enter their name');
  const rule = checkPasswordRules(password);
  if (rule) return fail(rule);
  const db = await getDB();
  if (await db.prepare(`SELECT 1 FROM admins WHERE email = ?`).bind(email).first()) return fail('That email already has access');
  await createAdmin(email, name, password);
  return json({ ok: true });
}
