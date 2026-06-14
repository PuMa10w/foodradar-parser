import { motion } from 'framer-motion'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

const variants = {
  initial: { opacity: 0, x: -20 },
  animate: { opacity: 1, x: 0 },
  exit: { opacity: 0, x: 20 },
}

export function PageTransition({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      variants={variants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={{ duration: 0.2, ease: 'easeInOut' }}
    >
      {children}
    </motion.div>
  )
}

// Hook для мобильных переходов
export function usePageTransition() {
  const router = useRouter()
  
  useEffect(() => {
    // Плавный скролл при переходах
    const handleRouteChange = () => {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
    
    router.events.on('routeChangeComplete', handleRouteChange)
    return () => router.events.off('routeChangeComplete', handleRouteChange)
  }, [router])
}
