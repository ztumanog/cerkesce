import type { MetadataRoute } from 'next/types';

const PUBLIC_ROUTES = [
  '/',
  '/sozluk',
  '/sozluk/alfabe',
  '/sozluk/converter',
  '/sozluk/morphology',
  '/sozluk/family',
  '/sozluk/oneri',
  '/kavramlar',
  '/kaynaklar',
  '/dialect-search',
  '/arama',
  '/araclar',
  '/explorer',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.NEXT_PUBLIC_APP_URL ||
    'https://cerkesce.org'
  ).replace(/\/+$/, '');

  return PUBLIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route}`,
    changeFrequency: route === '/' || route === '/sozluk' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : route === '/sozluk' ? 0.9 : 0.7,
  }));
}
