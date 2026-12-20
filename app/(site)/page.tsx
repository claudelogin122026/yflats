import Link from 'next/link';
import HeroTabs from '@/components/HeroTabs';
import PropertyCard from '@/components/PropertyCard';
import { getPublishedListings } from '@/lib/listings';
import { areas } from '@/lib/areas';
import { site } from '@/lib/site';

const trust = [
  { title: 'Local Wolverhampton team', body: 'We live and work in the area we sell in.', color: 'bg-pink' },
  { title: 'Every listing checked', body: 'Ownership, EPC and key details verified before a home goes live.', color: 'bg-blue' },
  { title: 'Clear, upfront fees', body: `${site.sellingFee}, with no hidden extras.`, color: 'bg-green' },
];

const steps = [
  { n: 1, title: 'Free valuation', body: 'We visit your home and give you an honest asking price based on local sales.', color: 'bg-pink' },
  { n: 2, title: 'We list and market it', body: 'Professional photos, a floor plan and a full listing on our site and the major portals.', color: 'bg-blue' },
  { n: 3, title: 'Viewings to completion', body: 'We handle viewings and offers, then chase the sale through to completion.', color: 'bg-green' },
];

export const dynamic = 'force-dynamic';

export default async function Home() {
  const properties = await getPublishedListings();
  const latest = [...properties].filter((p) => p.status === 'For sale').sort((a, b) => a.addedDays - b.addedDays).slice(0, 3);
  return (
    <>
      <section className="hero">
        <div className="shape bg-blue" style={{ left: -60, bottom: -70, width: 170, height: 170, borderRadius: 999 }} />
        <div className="shape bg-pink" style={{ right: '28%', top: -40, width: 90, height: 90, transform: 'rotate(18deg)' }} />
        <div className="shape bg-green" style={{ right: -50, bottom: -50, width: 150, height: 150, borderRadius: 999 }} />
        <div className="hero-inner">
          <div className="stack" style={{ flex: '1 1 560px', gap: 20 }}>
            <span className="tag bg-green" style={{ alignSelf: 'flex-start', fontSize: 13 }}>
              Local agents · Wolverhampton
            </span>
            <h1>
              <span className="highlight bg-pink">Flats.</span> <span className="highlight bg-blue">Houses.</span> Wolverhampton.{' '}
              <span className="highlight bg-green">Sorted.</span>
            </h1>
            <p style={{ fontSize: 19, maxWidth: 620 }}>Every home on yFlats is checked and listed by our own local team, with clear details and no surprises.</p>
            <HeroTabs />
          </div>
        </div>
      </section>

      <section className="container" style={{ paddingTop: 48 }}>
        <div className="grid-3">
          {trust.map((t) => (
            <div key={t.title} className="box row" style={{ padding: 20, alignItems: 'flex-start', flexWrap: 'nowrap' }}>
              <span className={`${t.color}`} style={{ width: 44, height: 44, flex: '0 0 44px', border: 'var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#111" strokeWidth="2.6" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              </span>
              <div>
                <div style={{ fontWeight: 700 }}>{t.title}</div>
                <div className="muted" style={{ fontSize: 14 }}>
                  {t.body}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 28 }}>
          <div>
            <p className="eyebrow">Just listed</p>
            <h2 style={{ fontSize: 40 }}>Latest properties</h2>
          </div>
          <Link href="/properties" style={{ fontWeight: 700 }}>
            View all properties →
          </Link>
        </div>
        <div className="grid">
          {latest.map((p) => (
            <PropertyCard key={p.slug} p={p} />
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 64 }}>
        <h2 style={{ fontSize: 40, marginBottom: 8 }}>Selling your home? Here&apos;s how it works</h2>
        <p className="muted" style={{ fontSize: 17, marginBottom: 28 }}>
          A simple, local service from valuation to completion.
        </p>
        <div className="grid-3">
          {steps.map((s) => (
            <div key={s.n} className={`box box-lift ${s.color} stack`} style={{ padding: 28, gap: 10 }}>
              <span className="bg-white" style={{ width: 48, height: 48, border: 'var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 22 }}>
                {s.n}
              </span>
              <h3 style={{ fontSize: 22 }}>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
        <Link href="/sell" className="btn btn-dark" style={{ marginTop: 28 }}>
          Find out more about selling
        </Link>
      </section>

      <section className="bg-white" style={{ borderTop: 'var(--line)', borderBottom: 'var(--line)' }}>
        <div className="container section">
          <h2 style={{ fontSize: 34, marginBottom: 20 }}>Explore Wolverhampton areas</h2>
          <div className="row" style={{ gap: 12 }}>
            {areas.map((a) => (
              <Link key={a.slug} href={`/areas/${a.slug}`} className={`btn bg-${a.color}`}>
                {a.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="box bg-orange row" style={{ padding: 48, justifyContent: 'space-between', gap: 32 }}>
          <div style={{ flex: '1 1 420px' }}>
            <h2 style={{ fontSize: 38, marginBottom: 8 }}>What&apos;s your home worth?</h2>
            <p style={{ fontSize: 17 }}>Book a free, no-obligation valuation with our local team.</p>
          </div>
          <Link href="/valuation" className="btn btn-dark">
            Book a free valuation
          </Link>
        </div>
      </section>
    </>
  );
}
