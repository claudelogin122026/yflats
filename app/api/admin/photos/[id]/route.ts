import { requireAdminApi } from '@/lib/auth';
import { getDB } from '@/lib/db';
import { json, fail, readJson } from '@/lib/api';

type Ctx = { params: Promise<{ id: string }> };
const okId = (s: string) => /^[0-9a-f]{24}$/.test(s);

// Move a photo one place earlier or later.
export async function PATCH(req: Request, { params }: Ctx) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const { id } = await params;
  if (!okId(id)) return fail('Not found', 404);
  const body = await readJson(req);
  const dir = body?.direction === 'up' ? -1 : body?.direction === 'down' ? 1 : 0;
  if (!dir) return fail('Invalid direction');
  const db = await getDB();
  const photo = await db.prepare(`SELECT listing_id FROM photos WHERE id = ?`).bind(id).first<{ listing_id: number }>();
  if (!photo) return fail('Not found', 404);
  const { results } = await db.prepare(`SELECT id FROM photos WHERE listing_id = ? ORDER BY position`).bind(photo.listing_id).all<{ id: string }>();
  const order = results.map((r) => r.id);
  const i = order.indexOf(id);
  const j = i + dir;
  if (j < 0 || j >= order.length) return json({ ok: true });
  [order[i], order[j]] = [order[j], order[i]];
  await db.batch(order.map((pid, pos) => db.prepare(`UPDATE photos SET position = ? WHERE id = ?`).bind(pos, pid)));
  return json({ ok: true });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const { id } = await params;
  if (!okId(id)) return fail('Not found', 404);
  const db = await getDB();
  await db.prepare(`DELETE FROM photos WHERE id = ?`).bind(id).run();
  return json({ ok: true });
}
