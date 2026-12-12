'use client';

import Link from 'next/link';
import type { Property } from '@/lib/properties';
import { formatPrice } from '@/lib/properties';
import { getArea } from '@/lib/areas';
import { useSaved } from './SavedProvider';
import { Heart } from './Icons';

const tagColor: Record<string, string> = { New: 'bg-green', Reduced: 'bg-orange', 'Sold STC': 'bg-white', 'Under offer': 'bg-white' };

export default function PropertyCard({ p }: { p: Property }) {
  const { isSaved, toggle } = useSaved();
  const saved = isSaved(p.slug);
  const label = p.status !== 'For sale' ? p.status : p.tag;
  return (
    <article className="card box box-lift">
      <Link href={`/properties/${p.slug}`} className="card-link">
        <div className={`photo bg-${p.color}`}>
          {p.photos[0] ? <img src={p.photos[0]} alt={`${p.title}, ${p.street}`} /> : <span>Photo coming soon</span>}
          {label && <span className={`tag ${tagColor[label] ?? 'bg-white'}`}>{label}</span>}
        </div>
        <div className="card-body">
          <div className="price">{formatPrice(p.price)}</div>
          <div style={{ fontWeight: 700 }}>{p.title}</div>
          <div className="muted" style={{ fontSize: 14 }}>
            {p.street}, {getArea(p.area)?.name ?? p.area}, {p.postcode}
          </div>
          <div className="row" style={{ gap: 6, marginTop: 10 }}>
            <span className="tag bg-yellow">{p.bedrooms} bed</span>
            <span className="tag bg-pink">{p.bathrooms} bath</span>
            <span className="tag bg-orange">{p.tenure}</span>
            <span className="tag bg-green">EPC {p.epc}</span>
          </div>
        </div>
      </Link>
      <button type="button" className="save-btn" onClick={() => toggle(p.slug)} aria-pressed={saved} aria-label={saved ? 'Remove from saved' : 'Save property'}>
        <Heart filled={saved} />
      </button>
    </article>
  );
}

