// Intelligenter product categories

export const CATEGORIES = {
  dairy: {
    name: 'Молочные продукты',
    icon: '🥛',
    subcategories: [
      { id: 'milk', name: 'Молоко' },
      { id: 'yogurt', name: 'Йогурты и творог' },
      { id: 'cheese', name: 'Сыры' },
      { id: 'kefir', name: 'Кефир' },
    ],
    keywords: ['молоко', 'йогурт', 'сыр', 'творог', 'кefир', 'ряженка'],
  },
  meat: {
    name: 'Мясо и рыба',
    icon: '🥩',
    subcategories: [
      { id: 'beef', name: 'Говядина' },
      { id: 'pork', name: 'Свинина' },
      { id: 'chicken', name: 'Птица' },
      { id: 'sausage', name: 'Колбасы' },
      { id: 'fish', name: 'Рыба' },
    ],
    keywords: ['говядина', 'свинина', 'курин', 'рыба', 'форель', 'салями'],
  },
  bread: {
    name: 'Хлеб и выпечка',
    icon: '🍞',
    keywords: ['хлеб', 'булка', 'батон', 'лаваш', 'печенье'],
  },
  eggs: {
    name: 'Яйца',
    icon: '🥚',
    keywords: ['яйцо', 'гуси', 'перея', 'курин'],
  },
  vegetables: {
    name: 'Овощи и фрукты',
    icon: '🥦',
    subcategories: [
      { id: 'vegetables', name: 'Овощи' },
      { id: 'fruits', name: 'Фрукты' },
    ],
    keywords: ['огурец', 'помидор', 'морков', 'яблоко', 'банан'],
  },
  beverages: {
    name: 'Напитки',
    icon: '🥤',
    keywords: ['кока-кола', 'пепси', 'вода', 'чай', 'кофе'],
  },
  household: {
    name: 'Бытовая химия',
    icon: '🧴',
    keywords: ['стиральный', 'гель', 'порошок', 'шампунь'],
  },
}

export function categorizeProduct(name: string) {
  const lower = name.toLowerCase()
  for (const [id, cat] of Object.entries(CATEGORIES)) {
    if (cat.keywords.some(k => lower.includes(k))) {
      return id
    }
  }
  return 'other'
}
