import Link from 'next/link';
import { requireAdminPage } from '@/lib/auth';
import { getDB } from '@/lib/db';
import AdminShell from '@/components/admin/AdminShell';
import EnquiryActions from '@/components/admin/EnquiryActions';

type Row = { id: number; kind: string; listing_ref: string | null; name: string; email: string; phone: string; message: string; details: string; status: string; created_at: number };

const kindLabel: Record<string, string> = { viewing: 'Viewing request', valuation: 'Valuation request', contact: 'Message' };
const kindColor: Record<string, string> = { viewing: 'bg-blue', valuation: 'bg-orange', contact: 'bg-yellow' };
const labels: Record<string, string> = { when: 'Preferred time', position: 'Position', address: 'Address', postcode: 'Postcode', type: 'Property type', timing: 'Timing', subject: 'Subject' };

type Search = { searchParams: Promise<{ show?: string }> };

export default async function EnquiriesPage({ searchParams }: Search) {
  const admin = await requireAdminPage();
  const show = (await searchParams).show === 'handled' ? 'handled' : 'new';
  const db = await getDB();
  const [{ results }, counts, listings] = await Promise.all([
    db.prepare(`SELECT * FROM enquiries WHERE status = ? ORDER BY created_at DESC LIMIT 200`).bind(show).all<Row>(),
    db.prepare(`SELECT status, COUNT(*) AS n FROM enquiries GROUP BY status`).all<{ status: string; n: number }>(),
    db.prepare(`SELECT id, ref, data FROM listings`).all<{ id: number; ref: string; data: string }>(),
  ]);
  const n = (s: string) => counts.results.find((c) => c.status === s)?.n ?? 0;
  const byRef = new Map(listings.results.map((l) => [l.ref, { id: l.id, title: (JSON.parse(l.data) as { title: string }).title }]));
  const fmt = new Intl.DateTimeFormat('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Europe/London' });

  return (
    <AdminShell admin={admin} active="/admin/enquiries" newEnquiries={n('new')}>
      <h1 style={{ fontSize: 34, marginBottom: 12 }}>Enquiries</h1>
      <div className="row" style={{ gap: 8, marginBottom: 20 }}>
        <Link href="/admin/enquiries" className={`btn admin-btn-sm ${show === 'new' ? 'bg-yellow' : ''}`}>
          New ({n('new')})
        </Link>
        <Link href="/admin/enquiries?show=handled" className={`btn admin-btn-sm ${show === 'handled' ? 'bg-yellow' : ''}`}>
          Handled ({n('handled')})
        </Link>
      </div>
      {results.length ? (
        <div className="stack" style={{ gap: 14 }}>
          {results.map((e) => {
            const details = Object.entries(JSON.parse(e.details || '{}') as Record<string, string>).filter(([, v]) => v);
            const listing = e.listing_ref ? byRef.get(e.listing_ref) : undefined;
            const subject = `Re: your yFlats ${e.kind === 'viewing' ? 'viewing request' : e.kind === 'valuation' ? 'valuation request' : 'enquiry'}${e.listing_ref ? ` (${e.listing_ref})` : ''}`;
            return (
              <article key={e.id} className="box admin-enquiry">
                <div className="row" style={{ justifyContent: 'space-between', gap: 8 }}>
                  <div className="row" style={{ gap: 8 }}>
                    <span className={`tag ${kindColor[e.kind] ?? 'bg-white'}`}>{kindLabel[e.kind] ?? e.kind}</span>
                    {e.listing_ref && (
                      <span className="tag bg-white">
                        {listing ? <Link href={`/admin/listings/${listing.id}`}>{e.listing_ref} · {listing.title}</Link> : e.listing_ref}
                      </span>
                    )}
                  </div>
                  <time className="muted" style={{ fontSize: 13 }} dateTime={new Date(e.created_at).toISOString()}>
                    {fmt.format(e.created_at)}
                  </time>
                </div>
                <h2 style={{ fontSize: 20, marginTop: 10 }}>{e.name}</h2>
                <div className="row" style={{ gap: 16, fontSize: 15 }}>
                  {e.email && <a href={`mailto:${e.email}`}>{e.email}</a>}
                  {e.phone && <a href={`tel:${e.phone.replace(/\s/g, '')}`}>{e.phone}</a>}
                </div>
                {e.message && <p style={{ whiteSpace: 'pre-wrap', marginTop: 10 }}>{e.message}</p>}
                {details.length > 0 && (
                  <dl className="admin-details">
                    {details.map(([k, v]) => (
                      <div key={k}>
                        <dt>{labels[k] ?? k}</dt>
                        <dd>{v}</dd>
                      </div>
                    ))}
                  </dl>
                )}
                <EnquiryActions id={e.id} status={e.status} replyHref={e.email ? `mailto:${e.email}?subject=${encodeURIComponent(subject)}` : undefined} />
              </article>
            );
          })}
        </div>
      ) : (
        <div className="box" style={{ padding: 24 }}>
          {show === 'new' ? 'No new enquiries. New viewing, valuation and contact requests from the site appear here.' : 'Nothing marked as handled yet.'}
        </div>
      )}
    </AdminShell>
  );
}
