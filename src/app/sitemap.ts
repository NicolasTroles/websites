import type { MetadataRoute } from 'next';
import { site } from '@/config/site.config';

// One-page site: one URL. Anchors live in llms.txt, not here. lastModified is
// the last real content change, kept in the config.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: site.seo.url,
      lastModified: new Date(site.seo.lastModified),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
