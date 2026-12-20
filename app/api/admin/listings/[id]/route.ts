import { requireAdminApi } from '@/lib/auth';
import { cleanListingInput, updateListing, deleteListing } from '@/lib/listings';
import { json, fail, readJson, idParam } from '@/lib/api';

type Ctx = { params: Promise<{ id: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const id = idParam((await params).id);
  if (!id) return fail('Not found', 404);
  const body = await readJson(req);
  if (!body) return fail('Invalid request');
  const clean = cleanListingInput(body, body.published === true);
  if (!clean.ok) return fail(clean.errors);
  const updated = await updateListing(id, clean.value, body.published === true);
  if (!updated) return fail('Not found', 404);
  return json({ ok: true, ...updated });
}

export async function DELETE(req: Request, { params }: Ctx) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const id = idParam((await params).id);
  if (!id) return fail('Not found', 404);
  await deleteListing(id);
  return json({ ok: true });
}
