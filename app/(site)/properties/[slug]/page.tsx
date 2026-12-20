import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { formatPrice } from '@/lib/properties';
import { getPublishedListing } from '@/lib/listings';
import { getArea } from '@/lib/areas';
import { site } from '@/lib/site';
import EnquiryForm from '@/components/EnquiryForm';
import SaveButton from '@/components/SaveButton';

type Params = { params: Promise<{ slug: string }> };

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = await getPublishedListing(slug);
  if (!p) return {};
  const area = getArea(p.area)?.name ?? '';
  return { title: `${p.title} for sale in ${area}, ${p.postcode}`, description: p.summary };
}

export default async function PropertyPage({ params }: Params) {
  const { slug } = await params;
  const p = await getPublishedListing(slug);
  if (!p) notFound();
  const area = getArea(p.area);

  const facts = [
    { label: 'Bedrooms', value: String(p.bedrooms), color: 'bg-yellow' },
    { label: 'Bathrooms', value: String(p.bathrooms), color: 'bg-pink' },
    { label: 'Receptions', value: String(p.receptions), color: 'bg-blue' },
    { label: 'Type', value: p.type, color: 'bg-green' },
    { label: 'Size', value: p.sizeSqFt ? `${p.sizeSqFt.toLocaleString('en-GB')} sq ft` : 'Ask agent', color: 'bg-orange' },
  ];

  const info: [string, string][] = [
    ['Price', `${p.priceQualifier} ${formatPrice(p.price)}`],
    ['Tenure', p.tenure],
    ['Council tax band', p.councilTaxBand],
    ['EPC rating', p.epc],
    ['Parking', p.material.parking],
    ['Heating', p.material.heating],
    ['Broadband', p.material.broadband],
    ['Flood risk', p.material.floodRisk],
    ['Chain', p.material.chain],
    ['Garden', p.material.garden],
    ['Construction', p.material.construction],
  ];
  if (p.material.lease) {
    info.push(['Lease remaining', p.material.lease.yearsRemaining], ['Ground rent', p.material.lease.groundRent], ['Service charge', p.material.lease.serviceCharge]);
  }

  const galleryColors = [`bg-${p.color}`, 'bg-pink', 'bg-green', 'bg-orange', 'bg-yellow'];

  return (
    <div className="container" style={{ paddingTop: 24 }}>
      <Link href="/properties" style={{ fontWeight: 700, fontSize: 14 }}>
        ← Back to properties
      </Link>

      <div className="gallery" style={{ marginTop: 16 }}>
        {galleryColors.map((c, i) => (
          <div key={i} className={c}>
            {p.photos[i] ? <img src={p.photos[i]} alt={`${p.title}, photo ${i + 1}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : i === 4 ? 'Floor plan' : `Photo ${i + 1}`}
          </div>
        ))}
      </div>

      <div className="with-sidebar" style={{ marginTop: 32 }}>
        <div className="main-col stack" style={{ gap: 32 }}>
          <div className="stack" style={{ gap: 6 }}>
            <div className="row" style={{ gap: 8 }}>
              {p.status !== 'For sale' && <span className="tag bg-white">{p.status}</span>}
              {p.tag && p.status === 'For sale' && <span className={`tag ${p.tag === 'New' ? 'bg-green' : 'bg-orange'}`}>{p.tag}</span>}
            </div>
            <div className="price" style={{ fontSize: 44 }}>{formatPrice(p.price)}</div>
            <div className="muted">{p.priceQualifier}</div>
            <h1 style={{ fontSize: 30, marginTop: 8 }}>{p.title} for sale</h1>
            <p style={{ fontSize: 17 }}>
              {p.street}, {area?.name}, Wolverhampton {p.postcode}
            </p>
            <div style={{ marginTop: 12 }}>
              <SaveButton slug={p.slug} />
            </div>
          </div>

          <div className="grid-3" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(130px, 1fr))', gap: 12 }}>
            {facts.map((f) => (
              <div key={f.label} className={`box ${f.color}`} style={{ padding: '14px 16px', boxShadow: '4px 4px 0 var(--ink)' }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{f.label}</div>
                <div style={{ fontSize: 18, fontWeight: 700 }}>{f.value}</div>
              </div>
            ))}
          </div>

          <section className="stack">
            <h2 style={{ fontSize: 26 }}>About this property</h2>
            <p style={{ fontSize: 17 }}>{p.description}</p>
            <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 1.9 }}>
              {p.features.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
          </section>

          <section className="box" style={{ padding: 24 }}>
            <h2 style={{ fontSize: 26 }}>Key information</h2>
            <p className="muted" style={{ fontSize: 14, margin: '4px 0 12px' }}>
              Material information supplied by the seller and checked by our team. Please confirm details with your solicitor.
            </p>
            <div className="info-grid">
              {info.map(([k, v]) => (
                <div key={k} className="info-row">
                  <span className="muted">{k}</span>
                  <span>{v}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="stack">
            <h2 style={{ fontSize: 26 }}>Location</h2>
            <div className="box bg-blue" style={{ height: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
              Map of {area?.name} (add Google Maps or Mapbox embed here)
            </div>
            {area && (
              <Link href={`/areas/${area.slug}`} style={{ fontWeight: 700 }}>
                Read our {area.name} area guide →
              </Link>
            )}
          </section>
        </div>

        <aside className="sidebar box stack" style={{ padding: 24, maxWidth: 380, flexBasis: 320 }}>
          <h2 style={{ fontSize: 24 }}>Book a viewing</h2>
          <EnquiryForm
            kind="viewing"
            extra={{ property: p.ref }}
            submitLabel="Request viewing"
            fields={[
              { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
              { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
              { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
              { name: 'when', label: 'Preferred time', type: 'select', options: ['Weekday daytime', 'Weekday evening', 'Saturday'] },
              { name: 'position', label: 'Your position', type: 'select', options: ['First-time buyer', 'Have a property to sell', 'Property sold, ready to move', 'Cash buyer / investor'] },
            ]}
          />
          <div style={{ borderTop: 'var(--line)', paddingTop: 16 }}>
            <div style={{ fontWeight: 700 }}>Prefer to call?</div>
            <div style={{ fontSize: 20, fontWeight: 700 }}>{site.phone}</div>
            <div className="muted" style={{ fontSize: 13 }}>Listing ref: {p.ref}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
