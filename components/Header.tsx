'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSaved } from './SavedProvider';
import { Heart, LogoMark } from './Icons';

const links = [
  { href: '/properties', label: 'Buy' },
  { href: '/sell', label: 'Sell' },
  { href: '/areas', label: 'Area guides' },
  { href: '/about', label: 'About us' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const path = usePathname();
  const { saved } = useSaved();
  return (
    <header className="header">
      <div className="header-inner">
        <Link href="/" className="logo" aria-label="yFlats home">
          <LogoMark />
          yFlats
        </Link>
        <nav className="nav" aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path.startsWith(l.href) ? 'page' : undefined}>
              {l.label}
            </Link>
          ))}
        </nav>
        <div className="row" style={{ gap: 12 }}>
          <Link href="/saved" className="saved-link" aria-label={`Saved properties (${saved.length})`}>
            <Heart filled={saved.length > 0} size={16} /> {saved.length}
          </Link>
          <Link href="/admin/login" className="btn">
            Login
          </Link>
          <Link href="/valuation" className="btn bg-pink">
            Free valuation
          </Link>
        </div>
      </div>
    </header>
  );
}
