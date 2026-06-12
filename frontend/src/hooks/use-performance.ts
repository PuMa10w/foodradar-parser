import { useEffect } from 'react'

export function usePerformance() {
  useEffect(() => {
    if ('connection' in navigator) {
      const conn = (navigator as any).connection
      if (conn.effectiveType.includes('slow')) {
        document.documentElement.classList.add('slow-connection')
      }
    }

    const observer = new PerformanceObserver(list => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('LCP:', entry.startTime)
        }
      }
    })

    observer.observe({ entryTypes: ['largest-contentful-paint'] })
  }, [])
}
