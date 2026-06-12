import { motion } from 'framer-motion'

interface ProductCardProps {
  name: string
  price: number
  oldPrice?: number
  discount?: number
  inStock: boolean
  storeName: string
  onAdd?: () => void
}

export function ProductCard({ name, price, oldPrice, discount, inStock, storeName, onAdd }: ProductCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="p-4 rounded-xl bg-card border border-border cursor-pointer"
    >
      <h3 className="font-semibold text-lg">{name}</h3>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-2xl font-bold text-primary">{price.toFixed(0)} ₽</span>
        {oldPrice && (
          <span className="text-sm text-muted-foreground line-through">
            {oldPrice.toFixed(0)} ₽
          </span>
        )}
        {discount && (
          <span className="text-sm font-medium text-green-500">
            -{discount}%
          </span>
        )}
      </div>
      <div className="text-sm text-muted-foreground mt-2">{storeName}</div>
      {!inStock && (
        <div className="text-red-500 text-sm mt-1">Нет в наличии</div>
      )}
      {onAdd && inStock && (
        <button
          onClick={onAdd}
          className="mt-3 w-full py-2 bg-secondary text-white rounded-lg hover:bg-secondary/90 transition"
        >
          В корзину
        </button>
      )}
    </motion.div>
  )
}
