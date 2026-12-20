'use client';

import { useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import PropertyCard from './PropertyCard';
import type { Property, PropertyType } from '@/lib/properties';
import { areas } from '@/lib/areas';

const types: PropertyType[] = ['House', 'Flat', 'Bungalow'];
const bedOpts = [0, 1, 2, 3, 4];

export default function PropertySearch({ properties }: { properties: Property[] }) {
  const params = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [area, setArea] = useState(params.get('area') ?? '');
  const [min, setMin] = useState(params.get('min') ?? '');
  const [max, setMax] = useState(params.get('max') ?? '');
  const [beds, setBeds] = useState(Number(params.get('beds') ?? 0));
  const [typeSel, setTypeSel] = useState<PropertyType[]>(types);
  const [includeSold, setIncludeSold] = useState(false);
  const [sort, setSort] = useState('newest');

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    let list = properties.filter((p) => {
      const areaName = areas.find((a) => a.slug === p.area)?.name.toLowerCase() ?? '';
      if (term && !(areaName.includes(term) || p.postcode.toLowerCase().startsWith(term) || p.title.toLowerCase().includes(term))) return false;
      if (area && p.area !== area) return false;
      if (min && p.price < Number(min)) return false;
      if (max && p.price > Number(max)) return false;
      if (beds && p.bedrooms < beds) return false;
      if (!typeSel.includes(p.type)) return false;
      if (!includeSold && p.status !== 'For sale') return false;
      return true;
    });
    list = [...list].sort((a, b) => (sort === 'high' ? b.price - a.price : sort === 'low' ? a.price - b.price : a.addedDays - b.addedDays));
    return list;
  }, [properties, q, area, min, max, beds, typeSel, includeSold, sort]);

  const toggleType = (t: PropertyType) => setTypeSel((s) => (s.includes(t) ? s.filter((x) => x !== t) : [...s, t]));
  const reset = () => {
    setQ(''); setArea(''); setMin(''); setMax(''); setBeds(0); setTypeSel(types); setIncludeSold(false);
  };

  return (
    <div className="with-sidebar">
      <aside className="sidebar box stack" style={{ padding: 22, gap: 18 }} aria-label="Filters">
        <h2 style={{ fontSize: 20 }}>Filters</h2>
        <div className="field">
          <label htmlFor="f-q">Area, postcode or keyword</label>
          <input id="f-q" className="input" value={q} onChange={(e) => setQ(e.target.value)} placeholder="e.g. WV6" />
        </div>
        <div className="field">
          <label htmlFor="f-area">Area</label>
          <select id="f-area" className="input" value={area} onChange={(e) => setArea(e.target.value)}>
            <option value="">All Wolverhampton</option>
            {areas.map((a) => (
              <option key={a.slug} value={a.slug}>
                {a.name}
              </option>
            ))}
          </select>
        </div>
        <div className="row" style={{ flexWrap: 'nowrap', gap: 10 }}>
          <div className="field">
            <label htmlFor="f-min">Min £</label>
            <select id="f-min" className="input" value={min} onChange={(e) => setMin(e.target.value)}>
              <option value="">No min</option>
              {[75000, 100000, 150000, 200000, 300000].map((v) => (
                <option key={v} value={v}>£{v.toLocaleString('en-GB')}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="f-max">Max £</label>
            <select id="f-max" className="input" value={max} onChange={(e) => setMax(e.target.value)}>
              <option value="">No max</option>
              {[150000, 200000, 250000, 350000, 500000].map((v) => (
                <option key={v} value={v}>£{v.toLocaleString('en-GB')}</option>
              ))}
            </select>
          </div>
        </div>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }}>
          <legend className="legend" style={{ marginBottom: 8 }}>Bedrooms</legend>
          <div className="row" style={{ gap: 8 }}>
            {bedOpts.map((b) => (
              <button key={b} type="button" className={`btn ${beds === b ? 'bg-yellow' : ''}`} style={{ minWidth: 48, padding: '0 10px' }} aria-pressed={beds === b} onClick={() => setBeds(b)}>
                {b === 0 ? 'Any' : `${b}+`}
              </button>
            ))}
          </div>
        </fieldset>
        <fieldset style={{ border: 0, padding: 0, margin: 0 }} className="stack">
          <legend className="legend" style={{ marginBottom: 8 }}>Property type</legend>
          {types.map((t) => (
            <label key={t} className="check">
              <input type="checkbox" checked={typeSel.includes(t)} onChange={() => toggleType(t)} /> {t === 'Flat' ? 'Flats / apartments' : `${t}s`}
            </label>
          ))}
        </fieldset>
        <label className="check">
          <input type="checkbox" checked={includeSold} onChange={(e) => setIncludeSold(e.target.checked)} /> Include sold STC and under offer
        </label>
        <button type="button" className="btn" onClick={reset}>
          Clear filters
        </button>
      </aside>

      <div className="main-col stack" style={{ gap: 20 }}>
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <p aria-live="polite" style={{ fontWeight: 700 }}>
            {results.length} {results.length === 1 ? 'property' : 'properties'} found
          </p>
          <div className="row" style={{ gap: 8 }}>
            <label htmlFor="sort" style={{ fontWeight: 700, fontSize: 14 }}>
              Sort by
            </label>
            <select id="sort" className="input" style={{ width: 'auto', height: 44 }} value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="newest">Newest first</option>
              <option value="high">Highest price</option>
              <option value="low">Lowest price</option>
            </select>
          </div>
        </div>
        {results.length ? (
          <div className="grid">
            {results.map((p) => (
              <PropertyCard key={p.slug} p={p} />
            ))}
          </div>
        ) : (
          <div className="box stack" style={{ padding: 32 }}>
            <h3 style={{ fontSize: 22 }}>No homes match those filters yet</h3>
            <p className="muted">Try widening your search, or register your details and we&apos;ll tell you when something comes up.</p>
            <a href="/contact" className="btn bg-yellow" style={{ alignSelf: 'flex-start' }}>
              Get property alerts
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
