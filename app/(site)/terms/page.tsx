import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = { title: "Terms of use" };

export default function Page() {
  return (
    <LegalPage
      title={'Terms of use'}
      intro={'The terms that apply when you use yflats.com.'}
      sections={[
        { heading: "Property information", body: "We take care to make listings accurate, but details are supplied by sellers. Check everything with your solicitor and surveyor." },
        { heading: "Using this site", body: "[Acceptable use, intellectual property and liability terms.]" },
        { heading: "Governing law", body: "These terms are governed by the laws of England and Wales." },
      ]}
    />
  );
}
