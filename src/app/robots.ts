import type { MetadataRoute } from 'next';
import { site } from '@/config/site.config';

// Everything public is open to search engines and to AI search/assistant
// crawlers: a local gym wants to be found and cited. The AI bots are listed
// by name so the intent is explicit and survives if the "*" rule is ever
// tightened.
const aiCrawlers = [
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Google-Extended',
  'Applebot-Extended',
  'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/' },
      { userAgent: aiCrawlers, allow: '/' },
    ],
    sitemap: `${site.seo.url}/sitemap.xml`,
    host: site.seo.url,
  };
}
