import { getDB } from '@/lib/db';
import { json, fail, readJson } from '@/lib/api';

// Receives viewing, valuation and contact enquiries and saves them for the admin inbox.
export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return fail('Invalid request');

  const kind = String(body.kind ?? '');
  if (!['viewing', 'valuation', 'contact'].includes(kind)) return fail('Unknown enquiry type');
  if (!body.name || !(body.email || body.phone) || body.consent !== 'on') return fail('Missing required fields');
  if (body.website) return json({ ok: true }); // hidden honeypot field filled in: a bot

  const s = (v: unknown, max = 200) => String(v ?? '').trim().slice(0, max);
  const known = new Set(['kind', 'name', 'email', 'phone', 'message', 'property', 'consent', 'website']);
  const details = Object.fromEntries(
    Object.entries(body)
      .filter(([k]) => !known.has(k))
      .slice(0, 20)
      .map(([k, v]) => [k.slice(0, 40), s(v, 500)]),
  );

  const db = await getDB();
  await db
    .prepare(`INSERT INTO enquiries (kind, listing_ref, name, email, phone, message, details, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`)
    .bind(kind, s(body.property, 20) || null, s(body.name, 120), s(body.email), s(body.phone, 40), s(body.message, 4000), JSON.stringify(details), Date.now())
    .run();
  return json({ ok: true });
}
