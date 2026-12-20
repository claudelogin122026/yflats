import Link from 'next/link';
import type { Admin } from '@/lib/auth';
import LogoutButton from './LogoutButton';

const nav = [
  { href: '/admin', label: 'Listings' },
  { href: '/admin/enquiries', label: 'Enquiries' },
  { href: '/admin/team', label: 'Team' },
];

export default function AdminShell({ admin, active, newEnquiries, children }: { admin: Admin; active: string; newEnquiries?: number; children: React.ReactNode }) {
  return (
    <div className="admin">
      <header className="admin-top">
        <div className="admin-top-inner">
          <Link href="/admin" className="admin-brand">
            yFlats <span>admin</span>
          </Link>
          <nav className="admin-nav" aria-label="Admin">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} aria-current={active === n.href ? 'page' : undefined}>
                {n.label}
                {n.href === '/admin/enquiries' && newEnquiries ? <span className="admin-count">{newEnquiries}</span> : null}
              </Link>
            ))}
          </nav>
          <div className="admin-user">
            <a href="/" target="_blank" rel="noreferrer">View site ↗</a>
            <span className="muted">{admin.name}</span>
            <LogoutButton />
          </div>
        </div>
      </header>
      <div className="testing-bar" role="note">
        This website is under construction and in testing.
      </div>
      <main id="main" className="admin-main">{children}</main>
    </div>
  );
}
