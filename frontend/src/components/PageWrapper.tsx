import { motion } from 'framer-motion'
import { pageVariants, transition } from '@/lib/motion-variants'

interface PageWrapperProps {
  children: React.ReactNode
  className?: string
}

export function PageWrapper({ children, className }: PageWrapperProps) {
  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  )
}

// Использование в страницах:
// export default function Page() {
//   return (
//     <PageWrapper>
//       <h1>Контент</h1>
//     </PageWrapper>
//   )
// }
