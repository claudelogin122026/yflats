import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Sell your home in Wolverhampton',
  description: 'Sell with a local Wolverhampton team: free valuation, professional photos, portal listings and help through to completion.',
};

const steps = [
  { title: 'Free valuation', body: 'We visit, look at recent local sales and agree an honest asking price with you.', color: 'bg-pink' },
  { title: 'Paperwork and checks', body: 'We carry out ID checks, confirm ownership and collect the EPC and property information.', color: 'bg-blue' },
  { title: 'Photos and listing', body: 'Professional photos and a floor plan, then your home goes live on yFlats and the major portals.', color: 'bg-green' },
  { title: 'Viewings and offers', body: 'We book and host viewings, qualify buyers and pass every offer to you in writing.', color: 'bg-orange' },
  { title: 'Sale agreed to completion', body: 'We keep buyers, solicitors and lenders moving until you hand over the keys.', color: 'bg-yellow' },
];

const included = ['Free valuation visit', 'Professional photos and floor plan', 'Listing on yFlats and major property portals', 'Accompanied viewings', 'Offer negotiation', 'Sales progression to completion'];

export default function SellPage() {
  return (
    <>
      <section className="hero">
        <div className="shape bg-pink" style={{ right: -40, top: -40, width: 160, height: 160, borderRadius: 999 }} />
        <div className="hero-inner">
          <div className="stack" style={{ flex: '1 1 600px', gap: 18 }}>
            <h1>
              Sell your home with a <span className="highlight bg-pink">local</span> team
            </h1>
            <p style={{ fontSize: 19, maxWidth: 620 }}>Honest pricing, great marketing and someone who picks up the phone. Our fee: {site.sellingFee}.</p>
            <div className="row">
              <Link href="/valuation" className="btn btn-dark">Book a free valuation</Link>
              <Link href="/fees" className="btn">See our fees</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2 style={{ fontSize: 38, marginBottom: 28 }}>How selling with yFlats works</h2>
        <div className="grid-3">
          {steps.map((s, i) => (
            <div key={s.title} className={`box ${s.color} stack`} style={{ padding: 24, gap: 8 }}>
              <span className="tag bg-white" style={{ alignSelf: 'flex-start' }}>Step {i + 1}</span>
              <h3 style={{ fontSize: 21 }}>{s.title}</h3>
              <p>{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container" style={{ paddingBottom: 32 }}>
        <div className="box" style={{ padding: 32 }}>
          <h2 style={{ fontSize: 30, marginBottom: 16 }}>What&apos;s included</h2>
          <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 2, columns: '2 260px' }}>
            {included.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          <p className="muted" style={{ marginTop: 16, fontSize: 14 }}>
            You&apos;ll receive our full terms of business before you instruct us.
          </p>
        </div>
      </section>
    </>
  );
}
