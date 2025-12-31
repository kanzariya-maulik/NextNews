import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://news-ochre-six.vercel.app';
  
  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'hourly',
      priority: 1,
    },
    {
      url: `${baseUrl}/bookmarks`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    // Note: Since articles are dynamic and from an external API, we can't easily list them all here 
    // without fetching all keys build-time. For a dynamic news site, usually only top categories 
    // and recent static pages are in sitemap, or a dynamic sitemap generation strategy is used.
    // For now, we list the main entry points.
  ];
}
