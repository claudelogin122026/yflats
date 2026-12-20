'use client';

import Link from 'next/link';
import { useSaved } from '@/components/SavedProvider';
import PropertyCard from '@/components/PropertyCard';
import type { Property } from '@/lib/properties';

export default function SavedList({ properties }: { properties: Property[] }) {
  const { saved } = useSaved();
  const list = properties.filter((p) => saved.includes(p.slug));
  return (
    <div className="container section stack" style={{ gap: 24 }}>
      <h1 style={{ fontSize: 'clamp(32px, 5vw, 48px)' }}>
        Your <span className="highlight bg-pink">saved</span> properties
      </h1>
      <p className="muted">Saved on this device only.</p>
      {list.length ? (
        <div className="grid">
          {list.map((p) => (
            <PropertyCard key={p.slug} p={p} />
          ))}
        </div>
      ) : (
        <div className="box stack" style={{ padding: 28 }}>
          <p>Nothing saved yet. Tap the heart on any property to keep it here.</p>
          <Link href="/properties" className="btn bg-yellow" style={{ alignSelf: 'flex-start' }}>
            Browse properties
          </Link>
        </div>
      )}
    </div>
  );
}
