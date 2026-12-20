import { Suspense } from 'react';
import type { Metadata } from 'next';
import PropertySearch from '@/components/PropertySearch';
import { getPublishedListings } from '@/lib/listings';

export const metadata: Metadata = {
  title: 'Properties for sale in Wolverhampton',
  description: 'Browse homes for sale across Wolverhampton, every one checked and listed by the yFlats team.',
};

export const dynamic = 'force-dynamic';

export default async function PropertiesPage() {
  const properties = await getPublishedListings();
  return (
    <div className="container" style={{ paddingTop: 40, paddingBottom: 24 }}>
      <h1 style={{ fontSize: 'clamp(30px, 4vw, 44px)', marginBottom: 8 }}>
        Properties for sale in <span className="highlight bg-yellow">Wolverhampton</span>
      </h1>
      <p className="muted" style={{ marginBottom: 28 }}>
        Every listing is checked by our team before it goes live.
      </p>
      <Suspense fallback={<p>Loading properties…</p>}>
        <PropertySearch properties={properties} />
      </Suspense>
    </div>
  );
}
