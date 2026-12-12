import type { Metadata } from 'next';
import EnquiryForm from '@/components/EnquiryForm';

export const metadata: Metadata = {
  title: 'Free property valuation in Wolverhampton',
  description: 'Book a free, no-obligation home valuation with the yFlats local team.',
};

export default function ValuationPage() {
  return (
    <div className="container section with-sidebar">
      <div className="main-col stack" style={{ gap: 18 }}>
        <span className="tag bg-green" style={{ alignSelf: 'flex-start' }}>Free · No obligation</span>
        <h1 style={{ fontSize: 'clamp(34px, 5vw, 54px)' }}>
          What&apos;s your home <span className="highlight bg-yellow">worth?</span>
        </h1>
        <p style={{ fontSize: 18, maxWidth: 560 }}>
          Tell us a little about your property and we&apos;ll arrange a visit. We base every valuation on real local sales, not guesswork.
        </p>
        <ul style={{ margin: 0, paddingLeft: 20, lineHeight: 2 }}>
          <li>A local agent visits at a time that suits you</li>
          <li>An honest asking price with evidence from nearby sales</li>
          <li>Advice on getting your home ready to sell</li>
        </ul>
      </div>
      <div className="box sidebar" style={{ padding: 24, maxWidth: 440, flexBasis: 380 }}>
        <h2 style={{ fontSize: 24, marginBottom: 12 }}>Book your valuation</h2>
        <EnquiryForm
          kind="valuation"
          submitLabel="Book free valuation"
          fields={[
            { name: 'name', label: 'Full name', required: true, autoComplete: 'name' },
            { name: 'phone', label: 'Phone', type: 'tel', required: true, autoComplete: 'tel' },
            { name: 'email', label: 'Email', type: 'email', required: true, autoComplete: 'email' },
            { name: 'address', label: 'Property address', required: true, autoComplete: 'street-address' },
            { name: 'postcode', label: 'Postcode', required: true, autoComplete: 'postal-code' },
            { name: 'type', label: 'Property type', type: 'select', options: ['House', 'Flat / apartment', 'Bungalow', 'Other'] },
            { name: 'timing', label: 'When are you thinking of selling?', type: 'select', options: ['As soon as possible', 'In the next 3 months', 'In 3–6 months', 'Just curious'] },
          ]}
        />
      </div>
    </div>
  );
}
