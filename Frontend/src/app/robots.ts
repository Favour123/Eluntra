import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/seoPages';

export default function robots(): MetadataRoute.Robots {
  const allowedBots = [
    '*',
    'Googlebot',
    'GPTBot',
    'OAI-SearchBot',
    'ClaudeBot',
    'PerplexityBot',
    'Google-Extended',
  ];

  return {
    rules: allowedBots.map((userAgent) => ({
      userAgent,
      allow: '/',
      disallow: '/api/',
    })),
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
