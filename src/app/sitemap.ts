import type { MetadataRoute } from 'next';
import { SERVICES } from '../data/services';
import { CITIES } from '../data/cities';

const BASE_URL = 'https://jacobslawncaredoctors.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date().toISOString();

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: now, changeFrequency: 'monthly', priority: 1.0 },
    { url: `${BASE_URL}/gallery`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${BASE_URL}/contact`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE_URL}/reviews`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE_URL}/privacy`, lastModified: now, changeFrequency: 'yearly', priority: 0.3 },
  ];

  // Service hub + 7 service pages
  const serviceRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/services`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    ...SERVICES.map((s) => ({
      url: `${BASE_URL}/services/${s.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];

  // Service-areas hub + 3 city pages
  const areaRoutes: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/service-areas`, lastModified: now, changeFrequency: 'monthly', priority: 0.85 },
    ...CITIES.map((c) => ({
      url: `${BASE_URL}/service-areas/${c.slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ];

  return [...coreRoutes, ...serviceRoutes, ...areaRoutes];
}
