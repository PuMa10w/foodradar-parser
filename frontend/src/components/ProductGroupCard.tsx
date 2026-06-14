import { MapPin, TrendingDown, ShoppingCart } from 'lucide-react'
import { motion } from 'framer-motion'

interface StorePrice {
  storeId: string
  storeName: string
  price: number
  oldPrice?: number
  inStock: boolean
  distance?: number // км
}

interface ProductGroup {
  id: string
  name: string
  image?: string
  prices: StorePrice[]
}

export function ProductGroupCard({ product }: { product: ProductGroup }) {
  // Сортируем по цене и расстоянию
  const sortedPrices = [...product.prices].sort((a, b) => {
    if (a.inStock !== b.inStock) return a.inStock ? -1 : 1
    if (a.distance && b.distance) return a.distance - b.distance
    return a.price - b.price
  })

  const bestPrice = sortedPrices[0]
  const discount = bestPrice.oldPrice 
    ? Math.round((1 - bestPrice.price / bestPrice.oldPrice) * 100)
    : 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="p-5 rounded-2xl bg-card border border-border"
    >
      <div className="flex gap-4 mb-4">
        <div className="w-24 h-24 bg-muted rounded-xl flex-shrink-0" />
        <div>
          <h3 className="font-semibold text-lg mb-1">{product.name}</h3>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-primary">{bestPrice.price} ₽</span>
            {discount > 0 && (
              <span className="text-sm text-green-500 flex items-center gap-1">
                <TrendingDown className="w-3 h-3" />
                -{discount}%
              </span>
            )}
          </div>
          <p className="text-sm text-muted-foreground">{bestPrice.storeName}</p>
        </div>
      </div>

      <div className="space-y-2 mb-3">
        {sortedPrices.slice(0, 5).map(p => (
          <div key={p.storeId} className="flex items-center justify-between py-2 border-b border-border last:border-0">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-primary" />
              <span className="text-sm">{p.storeName}</span>
              {p.distance && (
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <MapPin className="w-3 h-3" />
                  {p.distance} км
                </span>
              )}
            </div>
            <div className="flex items-center gap-3">
              <span className="font-medium">{p.price} ₽</span>
              {!p.inStock && (
                <span className="text-xs bg-red-500/20 text-red-500 px-2 py-1 rounded">
                  Нет
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      <button className="w-full py-2 bg-primary/10 text-primary rounded-lg font-medium hover:bg-primary/20 transition flex items-center justify-center gap-2">
        <ShoppingCart className="w-4 h-4" />
        В корзину
      </button>
    </motion.div>
  )
}
