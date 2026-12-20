import { requireAdminApi } from '@/lib/auth';
import { getDB } from '@/lib/db';
import { json, fail, idParam } from '@/lib/api';

const TYPES = ['image/jpeg', 'image/png', 'image/webp'];
const MAX_BYTES = 1_800_000; // D1 rows are capped at 2 MB; the admin page shrinks photos before upload
const MAX_PHOTOS = 30;

type Ctx = { params: Promise<{ id: string }> };

export async function POST(req: Request, { params }: Ctx) {
  const admin = await requireAdminApi(req);
  if (admin instanceof Response) return admin;
  const listingId = idParam((await params).id);
  if (!listingId) return fail('Not found', 404);
  const mime = (req.headers.get('content-type') ?? '').split(';')[0].trim();
  if (!TYPES.includes(mime)) return fail('Photos must be JPEG, PNG or WebP');
  const bytes = new Uint8Array(await req.arrayBuffer());
  if (!bytes.length) return fail('Empty file');
  if (bytes.length > MAX_BYTES) return fail('Photo is too large (max 1.8 MB after resizing)');
  const db = await getDB();
  const listing = await db.prepare(`SELECT id FROM listings WHERE id = ?`).bind(listingId).first();
  if (!listing) return fail('Not found', 404);
  const count = await db.prepare(`SELECT COUNT(*) AS n, COALESCE(MAX(position), -1) AS p FROM photos WHERE listing_id = ?`).bind(listingId).first<{ n: number; p: number }>();
  if ((count?.n ?? 0) >= MAX_PHOTOS) return fail(`Up to ${MAX_PHOTOS} photos per listing`);
  const id = [...crypto.getRandomValues(new Uint8Array(12))].map((b) => b.toString(16).padStart(2, '0')).join('');
  await db.batch([
    db.prepare(`INSERT INTO photos (id, listing_id, position, mime, bytes, created_at) VALUES (?, ?, ?, ?, ?, ?)`).bind(id, listingId, (count?.p ?? -1) + 1, mime, bytes, Date.now()),
    db.prepare(`UPDATE listings SET updated_at = ? WHERE id = ?`).bind(Date.now(), listingId),
  ]);
  return json({ ok: true, id, url: `/media/${id}` });
}
