import Link from 'next/link';
import { requireAdminPage } from '@/lib/auth';
import { getAllListings } from '@/lib/listings';
import { newEnquiryCount } from '@/lib/admin-data';
import { formatPrice } from '@/lib/properties';
import { getArea } from '@/lib/areas';
import AdminShell from '@/components/admin/AdminShell';

export default async function AdminHome() {
  const admin = await requireAdminPage();
  const [listings, newCount] = await Promise.all([getAllListings(), newEnquiryCount()]);
  const live = listings.filter((l) => l.published).length;
  return (
    <AdminShell admin={admin} active="/admin" newEnquiries={newCount}>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 20 }}>
        <div>
          <h1 style={{ fontSize: 34 }}>Listings</h1>
          <p className="muted">
            {live} live · {listings.length - live} draft
          </p>
        </div>
        <Link href="/admin/listings/new" className="btn bg-yellow">
          + Add a property
        </Link>
      </div>

      {newCount > 0 && (
        <Link href="/admin/enquiries" className="box bg-pink admin-banner">
          {newCount} new {newCount === 1 ? 'enquiry' : 'enquiries'} waiting → open the inbox
        </Link>
      )}

      {listings.length ? (
        <div className="box admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>Photo</th>
                <th>Ref</th>
                <th>Property</th>
                <th>Price</th>
                <th>Status</th>
                <th>On site</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {listings.map((l) => (
                <tr key={l.id}>
                  <td>
                    <div className={`admin-thumb bg-${l.color}`}>{l.photos[0] ? <img src={l.photos[0]} alt="" /> : <span>{l.photos.length}</span>}</div>
                  </td>
                  <td className="mono">{l.ref}</td>
                  <td>
                    <div style={{ fontWeight: 700 }}>
                      {l.title} {l.sample && <span className="tag bg-orange">Sample</span>}
                    </div>
                    <div className="muted" style={{ fontSize: 13 }}>
                      {l.street}, {getArea(l.area)?.name ?? l.area}, {l.postcode} · {l.photos.length} photo{l.photos.length === 1 ? '' : 's'}
                    </div>
                  </td>
                  <td>{formatPrice(l.price)}</td>
                  <td>{l.status}</td>
                  <td>{l.published ? <span className="tag bg-green">Live</span> : <span className="tag bg-white">Draft</span>}</td>
                  <td style={{ whiteSpace: 'nowrap' }}>
                    <Link href={`/admin/listings/${l.id}`} className="btn admin-btn-sm">
                      Edit
                    </Link>{' '}
                    {l.published && (
                      <a href={`/properties/${l.slug}`} target="_blank" rel="noreferrer" className="btn admin-btn-sm">
                        View ↗
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="box stack" style={{ padding: 28 }}>
          <p>No listings yet.</p>
          <Link href="/admin/listings/new" className="btn bg-yellow" style={{ alignSelf: 'flex-start' }}>
            Add your first property
          </Link>
        </div>
      )}
    </AdminShell>
  );
}
