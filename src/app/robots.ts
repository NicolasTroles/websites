import type { MetadataRoute } from 'next';
import { site } from '@/config/site.config';

// Everything public is open to search engines and to AI search/assistant
// crawlers, so the business can be found and cited.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${site.seo.url}/sitemap.xml`,
    host: site.seo.url,
  };
}
