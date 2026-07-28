import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/api/'], // Esconde os bastidores e o painel do Google
    },
    sitemap: 'https://www.canta.pro/sitemap.xml',
  };
}