import type { MetadataRoute } from 'next';
import { policies, policiesPath, requestPath, site } from '@/config/site.config';

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date(site.seo.lastModified);
  const paths = [
    '',
    requestPath,
    policiesPath,
    ...policies.map((p) => `${policiesPath}/${p.slug}`),
  ];
  return paths.map((path) => ({ url: `${site.seo.url}${path}`, lastModified }));
}
