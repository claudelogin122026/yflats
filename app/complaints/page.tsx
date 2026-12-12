import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = { title: "Complaints procedure" };

export default function Page() {
  return (
    <LegalPage
      title={'Complaints procedure'}
      intro={"If you're unhappy with our service, here's how we'll put it right."}
      sections={[
        { heading: "Step 1: tell us", body: "Email hello@yflats.com or write to [address]. We'll acknowledge your complaint within 3 working days." },
        { heading: "Step 2: our response", body: "We'll investigate and send a full written response within 15 working days." },
        { heading: "Step 3: independent review", body: "If you're still unhappy, you can refer your complaint to [Redress scheme name] within [time limit] of our final response." },
      ]}
    />
  );
}
