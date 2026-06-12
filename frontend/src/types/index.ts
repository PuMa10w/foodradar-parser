export interface Product {
  id: string
  name: string
  price: number
  oldPrice?: number
  discount?: number
  inStock: boolean
  storeId: string
  storeName: string
  imageUrl?: string
  category?: string
  updatedAt: string
}

export interface Store {
  id: string
  name: string
  slug: string
  rating: number
  promoCount: number
  latitude?: number
  longitude?: number
}

export interface PriceHistoryEntry {
  price: number
  timestamp: string
  storeId: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface PriceComparison {
  productId: string
  bestPrice: number
  prices: Product[]
}

export interface PriceIndex {
  category: string
  value: number
  changePercent: number
  trend: 'up' | 'down'
}
