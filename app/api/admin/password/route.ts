import { requireAdminApi, verifyLogin, setPassword, startSession, checkPasswordRules } from '@/lib/auth';
import { json, fail, readJson } from '@/lib/api';

export async function POST(req: Request) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const body = await readJson(req);
  const current = String(body?.current ?? '');
  const next = String(body?.next ?? '');
  const ok = await verifyLogin(admin.email, current);
  if (ok === 'locked') return fail('Too many attempts. Try again in 15 minutes.', 429);
  if (!ok) return fail('Current password is wrong', 401);
  const rule = checkPasswordRules(next);
  if (rule) return fail(rule);
  await setPassword(admin.id, next); // also signs out other devices
  await startSession(admin.id);
  return json({ ok: true });
}
