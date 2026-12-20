import Link from 'next/link';
import type { Metadata } from 'next';
import { areas } from '@/lib/areas';
import { getPublishedListings } from '@/lib/listings';

export const metadata: Metadata = {
  title: 'Wolverhampton area guides',
  description: 'Local guides to Wolverhampton neighbourhoods, with homes for sale in each area.',
};

export const dynamic = 'force-dynamic';

export default async function AreasPage() {
  const properties = await getPublishedListings();
  return (
    <div className="container section">
      <h1 style={{ fontSize: 'clamp(32px, 5vw, 50px)', marginBottom: 8 }}>
        Wolverhampton <span className="highlight bg-blue">area guides</span>
      </h1>
      <p className="muted" style={{ fontSize: 17, marginBottom: 32 }}>
        Find the neighbourhood that suits you, then see what&apos;s for sale there.
      </p>
      <div className="grid">
        {areas.map((a) => {
          const count = properties.filter((p) => p.area === a.slug && p.status === 'For sale').length;
          return (
            <Link key={a.slug} href={`/areas/${a.slug}`} className={`box box-lift bg-${a.color} stack`} style={{ padding: 28, gap: 8, textDecoration: 'none' }}>
              <h2 style={{ fontSize: 28 }}>{a.name}</h2>
              <div style={{ fontWeight: 600 }}>{a.postcodes}</div>
              <span className="tag bg-white" style={{ alignSelf: 'flex-start' }}>
                {count} for sale
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
