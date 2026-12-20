import { requireAdminApi } from '@/lib/auth';
import { getDB } from '@/lib/db';
import { json, fail, idParam } from '@/lib/api';

type Ctx = { params: Promise<{ id: string }> };

export async function DELETE(req: Request, { params }: Ctx) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const id = idParam((await params).id);
  if (!id) return fail('Not found', 404);
  if (id === admin.id) return fail('You cannot remove yourself');
  const db = await getDB();
  await db.batch([db.prepare(`DELETE FROM sessions WHERE admin_id = ?`).bind(id), db.prepare(`DELETE FROM admins WHERE id = ?`).bind(id)]);
  return json({ ok: true });
}
