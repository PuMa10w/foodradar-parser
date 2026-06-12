import { Star } from 'lucide-react'
import { motion } from 'framer-motion'

interface StoreCardProps {
  name: string
  rating: number
  promoCount: number
  distance?: string
}

export function StoreCard({ name, rating, promoCount, distance }: StoreCardProps) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="p-4 rounded-xl bg-card border border-border"
    >
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold text-lg">{name}</h3>
        <div className="flex items-center gap-1">
          <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          <span className="font-medium">{rating.toFixed(1)}</span>
        </div>
      </div>
      <div className="text-sm text-muted-foreground">
        {promoCount} активных акций
      </div>
      {distance && (
        <div className="text-sm text-primary mt-1">{distance} км</div>
      )}
    </motion.div>
  )
}
