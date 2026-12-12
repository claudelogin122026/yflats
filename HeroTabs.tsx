'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { SearchIcon } from './Icons';
import { site } from '@/lib/site';

const tabs = ['Buy', 'Sell', 'Value my home'] as const;

export default function HeroTabs() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('Buy');
  const router = useRouter();

  function search(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const q = new URLSearchParams();
    for (const [k, v] of fd.entries()) if (v) q.set(k, String(v));
    router.push(`/properties?${q.toString()}`);
  }

  return (
    <div style={{ width: '100%', maxWidth: 960 }}>
      <div className="tabs" role="tablist" aria-label="What would you like to do?">
        {tabs.map((t) => (
          <button key={t} type="button" role="tab" className="tab" aria-selected={tab === t} onClick={() => setTab(t)}>
            {t}
          </button>
        ))}
      </div>
      <div className="box tab-panel" role="tabpanel">
        {tab === 'Buy' && (
          <form className="row" style={{ alignItems: 'flex-end' }} onSubmit={search}>
            <div className="field" style={{ flex: '2 1 220px' }}>
              <label htmlFor="hero-q">Area or postcode</label>
              <input id="hero-q" name="q" className="input" placeholder="e.g. Tettenhall or WV6" />
            </div>
            <div className="field">
              <label htmlFor="hero-max">Max price</label>
              <select id="hero-max" name="max" className="input">
                <option value="">No max</option>
                <option value="150000">£150,000</option>
                <option value="250000">£250,000</option>
                <option value="350000">£350,000</option>
                <option value="500000">£500,000</option>
              </select>
            </div>
            <div className="field" style={{ flex: '1 1 120px' }}>
              <label htmlFor="hero-beds">Bedrooms</label>
              <select id="hero-beds" name="beds" className="input">
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </div>
            <button type="submit" className="btn bg-orange">
              <SearchIcon /> Search
            </button>
          </form>
        )}
        {tab === 'Sell' && (
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 380px' }}>
              <h2 style={{ fontSize: 22 }}>Sell with a local team</h2>
              <p className="muted">Professional photos, a listing on the major portals and help all the way to completion. Fee: {site.sellingFee}.</p>
            </div>
            <Link href="/sell" className="btn bg-blue">
              How selling works
            </Link>
          </div>
        )}
        {tab === 'Value my home' && (
          <div className="row" style={{ justifyContent: 'space-between' }}>
            <div style={{ flex: '1 1 380px' }}>
              <h2 style={{ fontSize: 22 }}>Free, no-obligation valuation</h2>
              <p className="muted">We visit your home and give you an honest price based on local sales.</p>
            </div>
            <Link href="/valuation" className="btn bg-green">
              Book a valuation
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
