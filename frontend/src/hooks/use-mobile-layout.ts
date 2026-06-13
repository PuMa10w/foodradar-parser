// src/hooks/use-mobile-layout.ts
import { useEffect } from 'react'

export function useMobileLayout() {
  useEffect(() => {
    // iOS viewport height fix
    const setVH = () => {
      const vh = window.innerHeight * 0.01
      document.documentElement.style.setProperty('--vh', `${vh}px`)
    }

    setVH()
    window.addEventListener('resize', setVH)

    // iOS momentum scroll
    document.querySelectorAll('.scroll-ios').forEach(el => {
      el.classList.add('-webkit-overflow-scrolling-touch')
    })

    return () => window.removeEventListener('resize', setVH)
  }, [])
}
