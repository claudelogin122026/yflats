import { requireAdminApi } from '@/lib/auth';
import { cleanListingInput, createListing } from '@/lib/listings';
import { json, fail, readJson } from '@/lib/api';

export async function POST(req: Request) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const body = await readJson(req);
  if (!body) return fail('Invalid request');
  const clean = cleanListingInput(body, body.published === true);
  if (!clean.ok) return fail(clean.errors);
  // New listings start as drafts until photos are added and the details are checked.
  const created = await createListing(clean.value, body.published === true);
  return json({ ok: true, ...created });
}
