import Link from 'next/link';
import { notFound } from 'next/navigation';
import { requireAdminPage } from '@/lib/auth';
import { getListingById, getListingPhotos, listingOptions } from '@/lib/listings';
import { newEnquiryCount } from '@/lib/admin-data';
import { areas } from '@/lib/areas';
import AdminShell from '@/components/admin/AdminShell';
import ListingForm from '@/components/admin/ListingForm';
import PhotoManager from '@/components/admin/PhotoManager';

type Params = { params: Promise<{ id: string }> };

export default async function EditListingPage({ params }: Params) {
  const admin = await requireAdminPage();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const listing = await getListingById(id);
  if (!listing) notFound();
  const photos = await getListingPhotos(id);
  return (
    <AdminShell admin={admin} active="/admin" newEnquiries={await newEnquiryCount()}>
      <Link href="/admin" className="admin-back">← All listings</Link>
      <div className="row" style={{ justifyContent: 'space-between', alignItems: 'flex-end', margin: '8px 0 24px' }}>
        <div>
          <h1 style={{ fontSize: 32 }}>{listing.title}</h1>
          <p className="muted">
            {listing.ref} · {listing.published ? 'Live on the site' : 'Draft (not on the site)'}
            {listing.sample ? ' · Sample listing: delete it once real homes are listed' : ''}
          </p>
        </div>
        {listing.published && (
          <a href={`/properties/${listing.slug}`} target="_blank" rel="noreferrer" className="btn">
            View on site ↗
          </a>
        )}
      </div>
      <PhotoManager listingId={id} initial={photos.map((p) => p.id)} />
      <ListingForm options={listingOptions} areas={areas.map((a) => ({ slug: a.slug, name: a.name }))} listing={listing} />
    </AdminShell>
  );
}
