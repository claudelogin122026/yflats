import 'server-only';

export const json = (data: unknown, status = 200) => Response.json(data, { status, headers: { 'Cache-Control': 'no-store' } });
export const fail = (error: string | string[], status = 400) => json({ ok: false, error: Array.isArray(error) ? error.join('. ') : error, errors: Array.isArray(error) ? error : [error] }, status);

export async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = await req.json();
    return body && typeof body === 'object' && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export function idParam(v: string) {
  const n = Number(v);
  return Number.isInteger(n) && n > 0 ? n : null;
}
