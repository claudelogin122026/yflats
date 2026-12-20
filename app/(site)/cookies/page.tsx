import type { Metadata } from 'next';
import LegalPage from '@/components/LegalPage';

export const metadata: Metadata = { title: "Cookie policy" };

export default function Page() {
  return (
    <LegalPage
      title={'Cookie policy'}
      intro={'How yflats.com uses cookies and similar storage.'}
      sections={[
        { heading: "Essential storage", body: "We store your saved properties on your own device so the heart button works. This does not identify you." },
        { heading: "Analytics", body: "[If you add analytics, list the cookies here and ask for consent before setting them.]" },
      ]}
    />
  );
}
