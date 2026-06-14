import { motion } from 'framer-motion'
import { useRouter } from 'next/router'
import { useEffect } from 'react'

export function PageTransition({ children }: { children: React.ReactNode }) {
  const router = useRouter()

  useEffect(() => {
    // Trigger enter animation on route change
  }, [router])

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: -20, scale: 1.02 }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 30,
        duration: 0.3
      }}
      className="min-h-screen"
    >
      {children}
    </motion.div>
  )
}

// Staggered grid animation
export function StaggerGrid({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { staggerChildren: 0.1 }
        }
      }}
      className="mobile-grid gap-4"
    >
      {React.Children.map(children, child => (
        <motion.div
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0 }
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  )
}
