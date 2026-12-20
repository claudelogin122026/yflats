import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export default function NotFound() {
  return (
    <>
    <Header />
    <div className="testing-bar" role="note">
      This website is under construction and in testing.
    </div>
    <main id="main" className="container section stack" style={{ alignItems: 'flex-start' }}>
      <h1 style={{ fontSize: 56 }}>
        <span className="highlight bg-orange">404</span>
      </h1>
      <p style={{ fontSize: 18 }}>We couldn&apos;t find that page. It may have been sold!</p>
      <Link href="/properties" className="btn btn-dark">
        Browse properties
      </Link>
    </main>
    <Footer />
    </>
  );
}
