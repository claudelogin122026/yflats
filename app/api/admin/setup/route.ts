import { adminCount, createAdmin, startSession, normaliseEmail, checkPasswordRules, sameOrigin, sha256 } from '@/lib/auth';
import { getEnv } from '@/lib/db';
import { json, fail, readJson } from '@/lib/api';

// Creates the first admin. Works only while there are no admins, and only with the setup code
// stored as the ADMIN_SETUP_CODE secret on the Worker.
export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  if ((await adminCount()) > 0) return fail('Setup is already done. Please sign in.', 403);
  const env = await getEnv();
  const body = await readJson(req);
  const code = String(body?.code ?? '').trim();
  if (!env.ADMIN_SETUP_CODE || (await sha256(code)) !== (await sha256(env.ADMIN_SETUP_CODE))) return fail('Setup code is wrong', 403);
  const email = normaliseEmail(body?.email);
  const name = String(body?.name ?? '').trim().slice(0, 80);
  const password = String(body?.password ?? '');
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return fail('Enter a valid email');
  if (!name) return fail('Enter your name');
  const rule = checkPasswordRules(password);
  if (rule) return fail(rule);
  const id = await createAdmin(email, name, password);
  await startSession(id);
  return json({ ok: true });
}
