import { motion } from 'framer-motion'
import { LucideIcon } from 'lucide-react'

interface PremiumCardProps {
  icon?: LucideIcon
  title: string
  description?: string
  price?: number
  oldPrice?: number
  discount?: number
  badge?: string
  onClick?: () => void
}

export function PremiumCard({ 
  icon: Icon, 
  title, 
  description, 
  price, 
  oldPrice, 
  discount,
  badge,
  onClick 
}: PremiumCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="group p-6 rounded-2xl bg-gradient-to-br from-card/50 to-card/30 border border-border/50 backdrop-blur hover:border-primary/30 transition-all cursor-pointer touch-target"
    >
      {/* Glow effect */}
      <div className="absolute -top-20 -right-20 w-40 h-40 bg-primary/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
      
      <div className="relative">
        {badge && (
          <span className="absolute top-0 right-0 text-xs bg-primary/20 text-primary px-2 py-1 rounded-full">
            {badge}
          </span>
        )}
        
        <div className="flex items-start gap-4">
          {Icon && (
            <div className="p-3 bg-primary/10 rounded-xl group-hover:bg-primary/20 transition-all">
              <Icon className="w-6 h-6 text-primary" />
            </div>
          )}
          
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-1 group-hover:text-primary transition-colors">
              {title}
            </h3>
            
            {description && (
              <p className="text-sm text-muted-foreground mb-3">{description}</p>
            )}
            
            {price && (
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-primary">{price} ₽</span>
                {oldPrice && (
                  <span className="text-sm text-muted-foreground line-through">{oldPrice} ₽</span>
                )}
                {discount && discount > 0 && (
                  <span className="text-sm font-medium text-green-500">
                    -{discount}%
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  )
}
