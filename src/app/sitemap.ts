import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://www.canta.pro',
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1.0, // Prioridade máxima para a Home
    },
    {
      url: 'https://www.canta.pro/tutorial',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8, // Alta prioridade para SEO de quem busca como usar
    },
    {
      url: 'https://www.canta.pro/contato',
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.5,
    },
  ];
}