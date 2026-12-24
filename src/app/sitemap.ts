import type { MetadataRoute } from 'next';
import { site } from '@/config/site.config';

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: site.seo.url, lastModified: new Date(site.seo.lastModified), priority: 1 }];
}
