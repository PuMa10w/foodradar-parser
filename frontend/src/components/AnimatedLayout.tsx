// Alternative layout with transitions
// Use this in individual pages instead of the main layout

import { motion } from 'framer-motion'
import { pageVariants, transition } from '@/lib/motion-variants'

export function AnimatedPage({ children }: { children: React.ReactNode }) {
  return (
    <motion.div
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageVariants}
      transition={transition}
    >
      {children}
    </motion.div>
  )
}
