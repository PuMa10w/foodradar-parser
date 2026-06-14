import { useEffect, useRef } from 'react'

const WS_URL = process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000'

export function useMobileWebSocket(productId: string, onMessage: (data: any) => void) {
  const wsRef = useRef<WebSocket | null>(null)
  const reconnectAttempts = useRef(0)
  const maxReconnects = 5

  useEffect(() => {
    if (!productId) return

    const connect = () => {
      // Use wss:// for HTTPS
      const wsUrl = window.location.protocol === 'https:' 
        ? WS_URL.replace('ws://', 'wss://') 
        : WS_URL
      
      const ws = new WebSocket(`${wsUrl}/prices/${productId}`)
      wsRef.current = ws

      ws.onopen = () => {
        reconnectAttempts.current = 0
        console.log('WebSocket connected')
      }

      ws.onmessage = (e) => {
        try {
          const data = JSON.parse(e.data)
          onMessage(data)
        } catch (err) {
          console.error('WS parse error:', err)
        }
      }

      ws.onclose = () => {
        if (reconnectAttempts.current < maxReconnects) {
          setTimeout(() => {
            reconnectAttempts.current++
            connect()
          }, 1000 * reconnectAttempts.current)
        }
      }

      ws.onerror = (e) => {
        console.error('WS error:', e)
        ws.close()
      }
    }

    connect()

    return () => {
      wsRef.current?.close()
    }
  }, [productId, onMessage])

  return wsRef.current
}
