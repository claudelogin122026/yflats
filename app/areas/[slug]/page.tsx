import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { areas, getArea } from '@/lib/areas';
import { properties } from '@/lib/properties';
import PropertyCard from '@/components/PropertyCard';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return areas.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const a = getArea(slug);
  return a ? { title: `Living in ${a.name}, Wolverhampton`, description: `Area guide and homes for sale in ${a.name} (${a.postcodes}).` } : {};
}

export default async function AreaPage({ params }: Params) {
  const { slug } = await params;
  const a = getArea(slug);
  if (!a) notFound();
  const homes = properties.filter((p) => p.area === a.slug);
  return (
    <>
      <section className={`bg-${a.color}`} style={{ borderBottom: 'var(--line)' }}>
        <div className="container" style={{ padding: '56px 24px' }}>
          <Link href="/areas" style={{ fontWeight: 700, fontSize: 14 }}>← All areas</Link>
          <h1 style={{ fontSize: 'clamp(36px, 6vw, 60px)', marginTop: 12 }}>{a.name}</h1>
          <p style={{ fontWeight: 600 }}>Postcodes: {a.postcodes}</p>
        </div>
      </section>
      <div className="container section stack" style={{ gap: 32 }}>
        <div className="prose">
          <h2>About {a.name}</h2>
          <p>{a.intro}</p>
        </div>
        <h2 style={{ fontSize: 30 }}>Homes in {a.name}</h2>
        {homes.length ? (
          <div className="grid">
            {homes.map((p) => (
              <PropertyCard key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          <div className="box" style={{ padding: 24 }}>
            Nothing listed in {a.name} right now. <Link href="/contact">Ask us to alert you</Link> when a home comes up.
          </div>
        )}
      </div>
    </>
  );
}
