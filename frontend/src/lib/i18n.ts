// src/lib/i18n.ts
export const translations = {
  ru: {
    search: 'Поиск товаров',
    cart: 'Корзина',
    map: 'Карта',
    stores: 'Магазины',
    priceHistory: 'История цены',
    subscribe: 'Подписаться',
    savings: 'Экономия',
  },
  en: {
    search: 'Search products',
    cart: 'Cart',
    map: 'Map',
    stores: 'Stores',
    priceHistory: 'Price history',
    subscribe: 'Subscribe',
    savings: 'Savings',
  },
}

export function useTranslation(lang: 'ru' | 'en' = 'ru') {
  return translations[lang]
}
