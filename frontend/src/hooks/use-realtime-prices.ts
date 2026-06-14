import { useEffect, useState } from 'react'

export function useRealTimePrices(productId: string) {
  const [price, setPrice] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Initial fetch
    fetch(`/api/products/${productId}`)
      .then(r => r.json())
      .then(data => {
        setPrice(data.price)
        setLoading(false)
      })

    // WebSocket updates
    const ws = new WebSocket(`ws://localhost:4000/prices/${productId}`)
    ws.onmessage = (e) => {
      const data = JSON.parse(e.data)
      setPrice(data.price)
    }

    return () => ws.close()
  }, [productId])

  return { price, loading }
}
