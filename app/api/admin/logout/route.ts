import { endSession, sameOrigin } from '@/lib/auth';
import { json, fail } from '@/lib/api';

export async function POST(req: Request) {
  if (!sameOrigin(req)) return fail('Bad origin', 403);
  await endSession();
  return json({ ok: true });
}
