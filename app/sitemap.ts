import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { getPublishedListings } from '@/lib/listings';
import { areas } from '@/lib/areas';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const properties = await getPublishedListings();
  const pages = ['', '/properties', '/sell', '/valuation', '/areas', '/about', '/contact', '/fees', '/privacy', '/terms', '/cookies', '/complaints'];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...properties.map((p) => ({ url: `${site.url}/properties/${p.slug}` })),
    ...areas.map((a) => ({ url: `${site.url}/areas/${a.slug}` })),
  ];
}
