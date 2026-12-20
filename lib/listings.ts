import 'server-only';
import { getDB } from './db';
import type { Property, PropertyType, Status, Tenure } from './properties';
import { areas } from './areas';
import { colors, type Color } from './site';

export type ListingRow = {
  id: number;
  slug: string;
  ref: string;
  published: number;
  data: string;
  created_at: number;
  updated_at: number;
  published_at: number | null;
};

export type AdminListing = Property & { id: number; published: boolean; createdAt: number; updatedAt: number };

const DAY = 86_400_000;

function toProperty(row: ListingRow, photoIds: string[]): AdminListing {
  const data = JSON.parse(row.data) as Omit<Property, 'slug' | 'ref' | 'photos' | 'addedDays'>;
  const since = row.published_at ?? row.created_at;
  return {
    ...data,
    sample: Boolean(data.sample),
    slug: row.slug,
    ref: row.ref,
    photos: photoIds.map((id) => `/media/${id}`),
    addedDays: Math.max(0, Math.floor((Date.now() - since) / DAY)),
    id: row.id,
    published: row.published === 1,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

async function photoMap(listingIds: number[]) {
  const map = new Map<number, string[]>();
  if (!listingIds.length) return map;
  const db = await getDB();
  const { results } = await db
    .prepare(`SELECT id, listing_id FROM photos WHERE listing_id IN (${listingIds.map(() => '?').join(',')}) ORDER BY listing_id, position`)
    .bind(...listingIds)
    .all<{ id: string; listing_id: number }>();
  for (const r of results) {
    const list = map.get(r.listing_id) ?? [];
    list.push(r.id);
    map.set(r.listing_id, list);
  }
  return map;
}

async function rowsToListings(rows: ListingRow[]) {
  const photos = await photoMap(rows.map((r) => r.id));
  return rows.map((r) => toProperty(r, photos.get(r.id) ?? []));
}

/** Published listings for the public site, newest first. */
export async function getPublishedListings(): Promise<Property[]> {
  const db = await getDB();
  const { results } = await db.prepare(`SELECT * FROM listings WHERE published = 1 ORDER BY COALESCE(published_at, created_at) DESC`).all<ListingRow>();
  return rowsToListings(results);
}

export async function getPublishedListing(slug: string): Promise<Property | null> {
  const db = await getDB();
  const row = await db.prepare(`SELECT * FROM listings WHERE slug = ? AND published = 1`).bind(slug).first<ListingRow>();
  if (!row) return null;
  return (await rowsToListings([row]))[0];
}

/** All listings, drafts included, for the admin area. */
export async function getAllListings(): Promise<AdminListing[]> {
  const db = await getDB();
  const { results } = await db.prepare(`SELECT * FROM listings ORDER BY updated_at DESC`).all<ListingRow>();
  return rowsToListings(results);
}

export async function getListingById(id: number): Promise<AdminListing | null> {
  const db = await getDB();
  const row = await db.prepare(`SELECT * FROM listings WHERE id = ?`).bind(id).first<ListingRow>();
  if (!row) return null;
  return (await rowsToListings([row]))[0];
}

export async function getListingPhotos(id: number) {
  const db = await getDB();
  const { results } = await db.prepare(`SELECT id, position FROM photos WHERE listing_id = ? ORDER BY position`).bind(id).all<{ id: string; position: number }>();
  return results;
}

// ---------- Input checking for the admin form ----------

const TENURES: Tenure[] = ['Freehold', 'Leasehold', 'Share of freehold'];
const TYPES: PropertyType[] = ['House', 'Flat', 'Bungalow'];
const STATUSES: Status[] = ['For sale', 'Under offer', 'Sold STC'];
const QUALIFIERS: Property['priceQualifier'][] = ['Guide price', 'Offers in the region of', 'Offers over', 'Fixed price'];
const EPC = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'Exempt', 'Awaiting'];
const BANDS = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'Exempt'];

export const listingOptions = { TENURES, TYPES, STATUSES, QUALIFIERS, EPC, BANDS };

export type ListingInput = Omit<Property, 'slug' | 'ref' | 'photos' | 'addedDays'>;

function str(v: unknown, max = 200) {
  return String(v ?? '').trim().slice(0, max);
}
function int(v: unknown, min: number, max: number) {
  const n = Math.round(Number(String(v ?? '').replace(/[£,\s]/g, '')));
  return Number.isFinite(n) ? Math.min(max, Math.max(min, n)) : NaN;
}
function pick<T extends string>(v: unknown, list: readonly T[]): T | null {
  const s = str(v) as T;
  return list.includes(s) ? s : null;
}

/** Checks the admin form's fields. Returns the clean listing or a list of problems. */
export function cleanListingInput(body: Record<string, unknown>, forPublish = true): { ok: true; value: ListingInput } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  const m = (body.material ?? {}) as Record<string, unknown>;
  const lease = (m.lease ?? null) as Record<string, unknown> | null;

  const title = str(body.title, 120);
  if (!title) errors.push('Title is required');
  const street = str(body.street, 120);
  if (!street) errors.push('Street is required');
  const area = str(body.area);
  if (!areas.some((a) => a.slug === area)) errors.push('Choose an area');
  const postcode = str(body.postcode, 10).toUpperCase();
  if (!/^[A-Z]{1,2}\d[A-Z\d]?( ?\d[A-Z]{2})?$/.test(postcode)) errors.push('Postcode looks wrong (e.g. WV6 or WV6 8QX)');
  const price = int(body.price, 0, 100_000_000);
  if (!price) errors.push('Price is required');
  const priceQualifier = pick(body.priceQualifier, QUALIFIERS);
  if (!priceQualifier) errors.push('Choose a price qualifier');
  const type = pick(body.type, TYPES);
  if (!type) errors.push('Choose a property type');
  const bedrooms = int(body.bedrooms, 0, 20);
  const bathrooms = int(body.bathrooms, 0, 20);
  const receptions = int(body.receptions, 0, 20);
  if ([bedrooms, bathrooms, receptions].some(Number.isNaN)) errors.push('Rooms must be numbers');
  const sizeSqFt = body.sizeSqFt === '' || body.sizeSqFt == null ? undefined : int(body.sizeSqFt, 0, 100_000);
  const tenure = pick(body.tenure, TENURES);
  if (!tenure) errors.push('Choose a tenure');
  const councilTaxBand = pick(body.councilTaxBand, BANDS);
  if (!councilTaxBand) errors.push('Choose a council tax band');
  const epc = pick(body.epc, EPC);
  if (!epc) errors.push('Choose an EPC rating');
  const status = pick(body.status, STATUSES);
  if (!status) errors.push('Choose a status');
  const tag = body.tag === 'New' || body.tag === 'Reduced' ? body.tag : undefined;
  const color = (pick(body.color, colors) ?? 'blue') as Color;
  const summary = str(body.summary, 200);
  if (!summary && forPublish) errors.push('Summary is required before going live');
  const description = str(body.description, 6000);
  if (!description && forPublish) errors.push('Description is required before going live');
  const features = (Array.isArray(body.features) ? body.features : String(body.features ?? '').split('\n'))
    .map((f) => str(f, 120))
    .filter(Boolean)
    .slice(0, 20);

  const material = {
    parking: str(m.parking),
    heating: str(m.heating),
    broadband: str(m.broadband),
    floodRisk: str(m.floodRisk),
    chain: str(m.chain),
    garden: str(m.garden),
    construction: str(m.construction),
    ...(tenure && tenure !== 'Freehold' && lease
      ? { lease: { yearsRemaining: str(lease.yearsRemaining), groundRent: str(lease.groundRent), serviceCharge: str(lease.serviceCharge) } }
      : {}),
  };
  for (const [k, label] of [
    ['parking', 'Parking'],
    ['heating', 'Heating'],
    ['broadband', 'Broadband'],
    ['floodRisk', 'Flood risk'],
    ['chain', 'Chain'],
    ['construction', 'Construction'],
  ] as const) {
    if (!material[k] && forPublish) errors.push(`${label} is required before going live (material information)`);
  }
  if (tenure && tenure !== 'Freehold' && forPublish) {
    const l = material.lease;
    if (!l || !l.yearsRemaining || !l.groundRent || !l.serviceCharge) errors.push('Leasehold homes need lease length, ground rent and service charge before going live');
  }

  if (errors.length) return { ok: false, errors };
  return {
    ok: true,
    value: {
      title, street, area, postcode, price, priceQualifier: priceQualifier!, type: type!, bedrooms, bathrooms, receptions,
      ...(sizeSqFt ? { sizeSqFt } : {}),
      tenure: tenure!, councilTaxBand: councilTaxBand!, epc: epc!, status: status!, ...(tag ? { tag } : {}),
      color, summary, description, features, material, sample: false,
    },
  };
}

function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 70);
}

async function uniqueSlug(base: string, exceptId?: number) {
  const db = await getDB();
  let slug = base;
  for (let i = 2; i < 100; i++) {
    const row = await db.prepare(`SELECT id FROM listings WHERE slug = ?`).bind(slug).first<{ id: number }>();
    if (!row || row.id === exceptId) return slug;
    slug = `${base}-${i}`;
  }
  return `${base}-${Date.now()}`;
}

export async function createListing(input: ListingInput, published: boolean) {
  const db = await getDB();
  const now = Date.now();
  const max = await db.prepare(`SELECT COALESCE(MAX(id), 0) AS m FROM listings`).first<{ m: number }>();
  let n = (max?.m ?? 0) + 1;
  let ref = `YF-${String(n).padStart(4, '0')}`;
  while (await db.prepare(`SELECT 1 FROM listings WHERE ref = ?`).bind(ref).first()) ref = `YF-${String(++n).padStart(4, '0')}`;
  const slug = await uniqueSlug(slugify(`${input.area} ${input.title}`));
  const res = await db
    .prepare(`INSERT INTO listings (slug, ref, published, data, created_at, updated_at, published_at) VALUES (?, ?, ?, ?, ?, ?, ?)`)
    .bind(slug, ref, published ? 1 : 0, JSON.stringify(input), now, now, published ? now : null)
    .run();
  return { id: res.meta.last_row_id, slug, ref };
}

export async function updateListing(id: number, input: ListingInput, published: boolean) {
  const db = await getDB();
  const row = await db.prepare(`SELECT * FROM listings WHERE id = ?`).bind(id).first<ListingRow>();
  if (!row) return null;
  const now = Date.now();
  // Keep the web address stable once a listing has been live, so shared links keep working.
  const slug = row.published_at ? row.slug : await uniqueSlug(slugify(`${input.area} ${input.title}`), id);
  const publishedAt = published ? row.published_at ?? now : row.published_at;
  await db
    .prepare(`UPDATE listings SET slug = ?, published = ?, data = ?, updated_at = ?, published_at = ? WHERE id = ?`)
    .bind(slug, published ? 1 : 0, JSON.stringify(input), now, publishedAt, id)
    .run();
  return { id, slug, ref: row.ref };
}

export async function deleteListing(id: number) {
  const db = await getDB();
  await db.batch([db.prepare(`DELETE FROM photos WHERE listing_id = ?`).bind(id), db.prepare(`DELETE FROM listings WHERE id = ?`).bind(id)]);
}
