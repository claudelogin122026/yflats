import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SavedProvider } from '@/components/SavedProvider';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'yFlats | Homes for sale in Wolverhampton', template: '%s | yFlats' },
  description: 'Local Wolverhampton estate agent. Every home checked and listed by our own team, with clear details and upfront fees.',
  openGraph: { siteName: 'yFlats', locale: 'en_GB', type: 'website' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Space+Grotesk:wght@500;700&display=swap"
        />
      </head>
      <body>
        <SavedProvider>
          <a href="#main" className="visually-hidden">
            Skip to content
          </a>
          <Header />
          <div className="owner-bar">
            yFlats is fully owned and operated by Nexbid. Please reach us at{' '}
            <a href="mailto:sales@nexbid.uk">sales@nexbid.uk</a>
          </div>
          <main id="main">{children}</main>
          <Footer />
        </SavedProvider>
      </body>
    </html>
  );
}
