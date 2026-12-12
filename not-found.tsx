import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="container section stack" style={{ alignItems: 'flex-start' }}>
      <h1 style={{ fontSize: 56 }}>
        <span className="highlight bg-orange">404</span>
      </h1>
      <p style={{ fontSize: 18 }}>We couldn&apos;t find that page. It may have been sold!</p>
      <Link href="/properties" className="btn btn-dark">
        Browse properties
      </Link>
    </div>
  );
}
