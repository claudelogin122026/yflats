import Link from 'next/link';
import type { Metadata } from 'next';
import { site } from '@/lib/site';

export const metadata: Metadata = { title: 'About us', description: 'yFlats is a small, local estate agent selling homes across Wolverhampton.' };

const values = [
  { title: 'Checked listings', body: 'We verify ownership, the EPC and key details before any home goes live.', color: 'bg-pink' },
  { title: 'Straight talking', body: 'Honest valuations and clear fees, with no pressure and no hidden extras.', color: 'bg-blue' },
  { title: 'Truly local', body: 'We focus on Wolverhampton, so we know the streets, schools and prices.', color: 'bg-green' },
];

export default function AboutPage() {
  return (
    <div className="container section stack" style={{ gap: 40 }}>
      <div className="prose stack">
        <h1 style={{ fontSize: 'clamp(34px, 5vw, 52px)' }}>
          About <span className="highlight bg-yellow">yFlats</span>
        </h1>
        <p style={{ fontSize: 18 }}>[Tell your story: who you are, why you started yFlats and what makes your service different.]</p>
      </div>
      <div className="grid-3">
        {values.map((v) => (
          <div key={v.title} className={`box ${v.color} stack`} style={{ padding: 24, gap: 8 }}>
            <h2 style={{ fontSize: 22 }}>{v.title}</h2>
            <p>{v.body}</p>
          </div>
        ))}
      </div>
      <div className="box stack" style={{ padding: 28 }}>
        <h2 style={{ fontSize: 26 }}>Regulated and protected</h2>
        <p>
          We are members of {site.redressScheme} and registered with HMRC for anti-money laundering supervision. If something goes wrong, our{' '}
          <Link href="/complaints">complaints procedure</Link> explains what we&apos;ll do.
        </p>
      </div>
    </div>
  );
}
