import SavedList from '@/components/SavedList';
import { getPublishedListings } from '@/lib/listings';

export const dynamic = 'force-dynamic';

export default async function SavedPage() {
  return <SavedList properties={await getPublishedListings()} />;
}
