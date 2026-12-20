import { requireAdminApi } from '@/lib/auth';
import { getDB } from '@/lib/db';
import { json, fail, readJson, idParam } from '@/lib/api';

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(req: Request, { params }: Ctx) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const id = idParam((await params).id);
  if (!id) return fail('Not found', 404);
  const body = await readJson(req);
  const status = body?.status === 'handled' ? 'handled' : body?.status === 'new' ? 'new' : null;
  if (!status) return fail('Invalid status');
  const db = await getDB();
  await db.prepare(`UPDATE enquiries SET status = ? WHERE id = ?`).bind(status, id).run();
  return json({ ok: true });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const id = idParam((await params).id);
  if (!id) return fail('Not found', 404);
  const db = await getDB();
  await db.prepare(`DELETE FROM enquiries WHERE id = ?`).bind(id).run();
  return json({ ok: true });
}
