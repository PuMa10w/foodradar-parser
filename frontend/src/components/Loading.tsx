import { motion } from 'framer-motion'

export function ProductSkeleton() {
  return (
    <div className="p-4 rounded-xl bg-card border border-border animate-pulse">
      <div className="h-6 bg-muted rounded mb-3" />
      <div className="h-4 bg-muted rounded mb-2 w-3/4" />
      <div className="h-8 bg-muted rounded mb-2 w-1/2" />
      <div className="h-4 bg-muted rounded w-1/4" />
    </div>
  )
}

export function LoadingSpinner({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
  const sizes = { sm: 16, md: 24, lg: 32 }
  return (
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
      className="border-2 border-primary border-t-transparent rounded-full"
      style={{ width: sizes[size], height: sizes[size] }}
    />
  )
}
