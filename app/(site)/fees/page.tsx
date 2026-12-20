import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = { title: "Our fees" };

export default function Page() {
  return (
    <LegalPage
      title={'Our fees'}
      intro={'Our fees for selling your home, set out clearly before you instruct us.'}
      sections={[
        { heading: "Selling fee", body: "[YOUR FEE], including VAT. Payable on completion only, unless your terms of business say otherwise." },
        { heading: "What's included", body: "Valuation, professional photos and floor plan, portal listings, viewings, offer negotiation and sales progression." },
        { heading: "Other costs", body: "[List any other charges, such as EPCs or withdrawal fees, with prices including VAT.]" },
        { heading: "Referral fees", body: "[Declare any referral fees you receive, e.g. from conveyancers or mortgage brokers, and how much.]" },
      ]}
    />
  );
}
