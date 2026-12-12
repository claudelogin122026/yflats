import Link from 'next/link';
import { site } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        <div>
          <div style={{ fontFamily: 'var(--font-head)', fontWeight: 700, fontSize: 22, color: '#fff' }}>yFlats</div>
          <div>{site.address}</div>
          <div>
            {site.phone} · <a href={`mailto:${site.email}`}>{site.email}</a>
          </div>
        </div>
        <div>
          <h3>Property</h3>
          <Link href="/properties">Properties for sale</Link>
          <br />
          <Link href="/valuation">Free valuation</Link>
          <br />
          <Link href="/areas">Area guides</Link>
          <br />
          <Link href="/saved">Saved properties</Link>
        </div>
        <div>
          <h3>Company</h3>
          <Link href="/about">About us</Link>
          <br />
          <Link href="/sell">Selling with us</Link>
          <br />
          <Link href="/fees">Fees</Link>
          <br />
          <Link href="/complaints">Complaints procedure</Link>
        </div>
        <div>
          <h3>Legal</h3>
          <Link href="/privacy">Privacy policy</Link>
          <br />
          <Link href="/cookies">Cookie policy</Link>
          <br />
          <Link href="/terms">Terms of use</Link>
        </div>
      </div>
      <div className="footer-bottom">
        Member of {site.redressScheme} (no. {site.redressMembership}) · Registered with HMRC for anti-money laundering
        supervision · {site.companyName}, registered in England and Wales, company no. {site.companyNumber}
      </div>
    </footer>
  );
}
