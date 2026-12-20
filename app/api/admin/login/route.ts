import { verifyLogin, startSession, normaliseEmail, sameOrigin } from '@/lib/auth';
import { json, fail, readJson } from '@/lib/api';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  const body = await readJson(req);
  const email = normaliseEmail(body?.email);
  const password = String(body?.password ?? '');
  if (!email || !password) return fail('Enter your email and password');
  const result = await verifyLogin(email, password);
  if (result === 'locked') return fail('Too many attempts. Try again in 15 minutes.', 429);
  if (!result) return fail('Email or password is wrong', 401);
  await startSession(result.id);
  return json({ ok: true });
}
