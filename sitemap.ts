import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';
import { properties } from '@/lib/properties';
import { areas } from '@/lib/areas';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/properties', '/sell', '/valuation', '/areas', '/about', '/contact', '/fees', '/privacy', '/terms', '/cookies', '/complaints'];
  return [
    ...pages.map((p) => ({ url: `${site.url}${p}` })),
    ...properties.map((p) => ({ url: `${site.url}/properties/${p.slug}` })),
    ...areas.map((a) => ({ url: `${site.url}/areas/${a.slug}` })),
  ];
}
