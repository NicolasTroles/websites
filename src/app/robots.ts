import type { MetadataRoute } from 'next';
import { site } from '@/config/site.config';

// The whole site is open to search engines and AI assistants: a local gym
// wants to be found and cited.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${site.seo.url}/sitemap.xml`,
    host: site.seo.url,
  };
}
