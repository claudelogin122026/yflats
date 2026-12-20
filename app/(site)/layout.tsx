import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="visually-hidden">
        Skip to content
      </a>
      <Header />
      <div className="owner-bar">
        yFlats is fully owned and operated by Nexbid. Please reach us at{' '}
        <a href="mailto:sales@nexbid.uk">sales@nexbid.uk</a>
      </div>
      <div className="testing-bar" role="note">
        This website is under construction and in testing.
      </div>
      <main id="main">{children}</main>
      <Footer />
    </>
  );
}
