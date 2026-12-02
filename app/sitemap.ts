import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return ['', '/features', '/download', '/changelog', '/docs'].map((path) => ({
    url: path || '/', 
    lastModified: new Date(),
    changeFrequency: path === '/changelog' ? 'weekly' : 'monthly',
    priority: path === '' ? 1 : 0.7,
  }));
}
