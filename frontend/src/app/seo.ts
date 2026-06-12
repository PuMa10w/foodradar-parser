// src/app/seo.ts
import { Metadata } from 'next'

export const defaultMetadata: Metadata = {
  title: {
    default: 'FoodRadar Moscow',
    template: '%s | FoodRadar Moscow',
  },
  description: 'AI-платформа для сравнения цен на продукты в 20 магазинах Москвы',
  keywords: ['цены', 'продукты', 'москва', 'акции', 'экономия'],
  authors: [{ name: 'FoodRadar Team' }],
  creator: 'FoodRadar',
  themeColor: '#0F172A',
  manifest: '/manifest.json',
  openGraph: {
    type: 'website',
    locale: 'ru_RU',
    url: 'https://foodradar.moscow',
    title: 'FoodRadar Moscow',
    description: 'Сравнивайте цены в 20 магазинах Москвы',
    siteName: 'FoodRadar',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'FoodRadar Moscow',
    description: 'AI-платформа для покупок',
  },
}
