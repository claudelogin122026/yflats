import Link from 'next/link';
import { requireAdminPage } from '@/lib/auth';
import { listingOptions } from '@/lib/listings';
import { newEnquiryCount } from '@/lib/admin-data';
import { areas } from '@/lib/areas';
import AdminShell from '@/components/admin/AdminShell';
import ListingForm from '@/components/admin/ListingForm';

export default async function NewListingPage() {
  const admin = await requireAdminPage();
  return (
    <AdminShell admin={admin} active="/admin" newEnquiries={await newEnquiryCount()}>
      <Link href="/admin" className="admin-back">← All listings</Link>
      <h1 style={{ fontSize: 32, margin: '8px 0 6px' }}>Add a property</h1>
      <p className="muted" style={{ marginBottom: 24 }}>Save it as a draft first, then add photos and put it live once everything is checked.</p>
      <ListingForm options={listingOptions} areas={areas.map((a) => ({ slug: a.slug, name: a.name }))} />
    </AdminShell>
  );
}
