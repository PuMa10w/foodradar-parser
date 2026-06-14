import { motion } from 'framer-motion'

export function ProductSkeleton() {
  return (
    <div className="p-5 rounded-2xl bg-card border border-border animate-pulse">
      <div className="flex gap-4 mb-4">
        <div className="w-24 h-24 bg-muted rounded-xl flex-shrink-0" />
        <div className="flex-1">
          <div className="h-5 bg-muted rounded mb-2 w-3/4" />
          <div className="h-6 bg-muted rounded mb-2 w-1/2" />
          <div className="h-4 bg-muted rounded w-1/4" />
        </div>
      </div>
      <div className="space-y-2">
        {[1, 2, 3].map(i => (
          <div key={i} className="h-10 bg-muted rounded" />
        ))}
      </div>
    </div>
  )
}

export function GridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <div className="grid gap-4 mobile-grid">
      {[...Array(count)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.1 }}
        >
          <ProductSkeleton />
        </motion.div>
      ))}
    </div>
  )
}
