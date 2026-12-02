import type { MetadataRoute } from 'next';
import { site } from '@/config/site.config';
import { guidePath } from '@/config/wheel-guide';

// Two indexable URLs: the one-page site and the wheel repair guide. Anchors
// (/#servicos) don't belong here, they live in llms.txt. lastModified is the
// last real content change, kept in the config, so every deploy doesn't claim
// the pages changed.
export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.seo.lastModified);
  return [
    { url: site.seo.url, lastModified, changeFrequency: 'monthly', priority: 1 },
    { url: `${site.seo.url}${guidePath}`, lastModified, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
