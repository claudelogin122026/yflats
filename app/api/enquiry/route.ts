import { NextResponse } from 'next/server';

// Receives viewing, valuation and contact enquiries.
// TODO before launch: send these to your inbox or CRM (e.g. Resend, Postmark or a Google Sheet),
// and add spam protection (e.g. Cloudflare Turnstile or a honeypot field).
export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid request' }, { status: 400 });
  }

  const kind = String(body.kind ?? '');
  if (!['viewing', 'valuation', 'contact'].includes(kind)) {
    return NextResponse.json({ ok: false, error: 'Unknown enquiry type' }, { status: 400 });
  }
  if (!body.name || !(body.email || body.phone) || body.consent !== 'on') {
    return NextResponse.json({ ok: false, error: 'Missing required fields' }, { status: 400 });
  }

  // Placeholder: log the enquiry on the server. Never log in production without a data-retention plan.
  console.log('[enquiry]', kind, { name: body.name, property: body.property ?? null, receivedAt: new Date().toISOString() });

  return NextResponse.json({ ok: true });
}
