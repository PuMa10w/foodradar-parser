import { useState, useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export function usePullToRefresh(onRefresh: () => Promise<void>) {
  const [refreshing, setRefreshing] = useState(false)
  const [pullDistance, setPullDistance] = useState(0)
  const startY = useRef(0)

  useEffect(() => {
    let animationFrame: number
    const threshold = 100

    const handleTouchStart = (e: TouchEvent) => {
      if (window.scrollY === 0) {
        startY.current = e.touches[0].clientY
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      const currentY = e.touches[0].clientY
      const diff = currentY - startY.current

      if (diff > 0 && diff < 200) {
        setPullDistance(diff)
      }
    }

    const handleTouchEnd = async () => {
      if (pullDistance > threshold) {
        setRefreshing(true)
        await onRefresh()
        setRefreshing(false)
      }
      setPullDistance(0)
    }

    document.addEventListener('touchstart', handleTouchStart)
    document.addEventListener('touchmove', handleTouchMove)
    document.addEventListener('touchend', handleTouchEnd)

    return () => {
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [pullDistance, onRefresh])

  return { refreshing, pullDistance }
}

// PullToRefresh component
export function PullToRefresh({ onRefresh, children }: any) {
  const { refreshing, pullDistance } = usePullToRefresh(onRefresh)

  return (
    <div>
      {pullDistance > 20 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-center py-2"
        >
          <div className={`w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin`} />
        </motion.div>
      )}
      {refreshing && (
        <div className="text-center py-4">
          <span>Обновление цен...</span>
        </div>
      )}
      {children}
    </div>
  )
}
