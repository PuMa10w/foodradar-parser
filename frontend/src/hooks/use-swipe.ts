import { useRef, useEffect } from 'react'

export function useSwipe(onSwipeLeft?: () => void, onSwipeRight?: () => void) {
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)

  useEffect(() => {
    const handleTouch = (element: HTMLElement) => {
      const handleTouchStart = (e: TouchEvent) => {
        touchStartX.current = e.touches[0].clientX
      }

      const handleTouchEnd = (e: TouchEvent) => {
        touchEndX.current = e.changedTouches[0].clientX
        const diff = touchStartX.current - touchEndX.current

        if (Math.abs(diff) > 50) {
          if (diff > 0 && onSwipeLeft) onSwipeLeft()
          if (diff < 0 && onSwipeRight) onSwipeRight()
        }
      }

      element.addEventListener('touchstart', handleTouchStart)
      element.addEventListener('touchend', handleTouchEnd)

      return () => {
        element.removeEventListener('touchstart', handleTouchStart)
        element.removeEventListener('touchend', handleTouchEnd)
      }
    }

    const element = document.querySelector('.swipe-container') as HTMLElement
    if (element) return handleTouch(element)
  }, [onSwipeLeft, onSwipeRight])
}
