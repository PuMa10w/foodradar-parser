import { MetadataRoute } from 'next'

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: 'https://foodradar.moscow', lastModified: new Date() },
    { url: 'https://foodradar.moscow/stores', lastModified: new Date() },
    { url: 'https://foodradar.moscow/map', lastModified: new Date() },
    { url: 'https://foodradar.moscow/cart', lastModified: new Date() },
  ]
}
