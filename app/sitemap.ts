import type { MetadataRoute } from 'next';
import { siteUrl } from '@/lib/seo';

const routes = ['/', '/products', '/science', '/ingredients', '/insights', '/about', '/contact'];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${siteUrl}${route === '/' ? '' : route}`,
    lastModified: new Date(),
    changeFrequency: route === '/' ? 'weekly' : 'monthly',
    priority: route === '/' ? 1 : 0.8,
  }));
}
