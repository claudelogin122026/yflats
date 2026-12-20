import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = { title: "Privacy policy" };

export default function Page() {
  return (
    <LegalPage
      title={'Privacy policy'}
      intro={'How yFlats Ltd collects, uses and protects your personal data under UK GDPR.'}
      sections={[
        { heading: "Who we are", body: "yFlats Ltd, [registered address]. ICO registration number: [Number]." },
        { heading: "What we collect", body: "Contact details you give us in forms, identity documents for anti-money laundering checks, and property details." },
        { heading: "Why we use it", body: "To arrange viewings and valuations, market properties, meet legal duties (including anti-money laundering checks), and reply to enquiries." },
        { heading: "How long we keep it", body: "[Set retention periods, e.g. AML records for five years after the business relationship ends.]" },
        { heading: "Your rights", body: "You can ask to see, correct or delete your data, or object to how we use it. Contact hello@yflats.com. You can also complain to the ICO." },
      ]}
    />
  );
}
