import { getDB } from '@/lib/db';

type Ctx = { params: Promise<{ id: string }> };

// Serves listing photos stored in D1. Photo ids never change, so browsers and Cloudflare can cache them for a long time.
export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  if (!/^[0-9a-f]{24}$/.test(id)) return new Response('Not found', { status: 404 });
  const db = await getDB();
  const row = await db.prepare(`SELECT mime, bytes FROM photos WHERE id = ?`).bind(id).first<{ mime: string; bytes: number[] | ArrayBuffer }>();
  if (!row) return new Response('Not found', { status: 404 });
  const body = row.bytes instanceof ArrayBuffer ? row.bytes : new Uint8Array(row.bytes);
  return new Response(body, {
    headers: { 'Content-Type': row.mime, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' },
  });
}
