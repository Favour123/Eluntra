import type { MetadataRoute } from 'next';
import { COMPARE_SLUGS } from '@/data/comparePages';
import { SEO_PAGE_LIST, SITE_URL } from '@/data/seoPages';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/privacy`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${SITE_URL}/terms`,
      lastModified: now,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  const toolRoutes: MetadataRoute.Sitemap = SEO_PAGE_LIST.map((page) => {
    const isCoreOrStudio = !page.baseToolSlug || page.baseToolSlug === page.slug;
    return {
      url: `${SITE_URL}/${page.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: isCoreOrStudio ? 0.9 : 0.8,
    };
  });

  const compareRoutes: MetadataRoute.Sitemap = COMPARE_SLUGS.map((slug) => ({
    url: `${SITE_URL}/compare/${slug}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85,
  }));

  return [...staticRoutes, ...toolRoutes, ...compareRoutes];
}
