// Real-time WebSocket client
import { useEffect } from 'react'

class PriceSocket {
  private socket: WebSocket | null = null

  connect() {
    this.socket = new WebSocket(process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000')
    
    this.socket.onopen = () => console.log('Price socket connected')
    this.socket.onmessage = (e) => {
      const data = JSON.parse(e.data)
      window.dispatchEvent(new CustomEvent('price-update', { detail: data }))
    }
  }

  subscribe(productId: string) {
    this.socket?.send(JSON.stringify({ type: 'subscribe', productId }))
  }

  disconnect() {
    this.socket?.close()
  }
}

export const priceSocket = new PriceSocket()

export function usePriceSocket(productId: string, onUpdate: (data: any) => void) {
  useEffect(() => {
    const handler = (e: any) => onUpdate(e.detail)
    window.addEventListener('price-update', handler)
    priceSocket.subscribe(productId)
    
    return () => window.removeEventListener('price-update', handler)
  }, [productId, onUpdate])
}
