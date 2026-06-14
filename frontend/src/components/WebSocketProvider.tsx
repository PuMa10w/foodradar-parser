import { createContext, useContext, useEffect, useState, ReactNode } from 'react'
import { io, Socket } from 'socket.io-client'

interface WSContext {
  socket: Socket | null
  connected: boolean
  lastPrice: any
  subscribeToProduct: (id: string) => void
}

const WSContext = createContext<WSContext>({
  socket: null,
  connected: false,
  lastPrice: null,
  subscribeToProduct: () => {},
})

export function WebSocketProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<Socket | null>(null)
  const [connected, setConnected] = useState(false)
  const [lastPrice, setLastPrice] = useState<any>(null)

  useEffect(() => {
    // Only connect on client side
    if (typeof window === 'undefined') return
    
    const ws = io(process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000', {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 5,
    })

    ws.on('connect', () => setConnected(true))
    ws.on('disconnect', () => setConnected(false))
    ws.on('price-update', (data) => setLastPrice(data))

    setSocket(ws)

    return () => {
      ws.disconnect()
      setSocket(null)
    }
  }, [])

  const subscribeToProduct = (productId: string) => {
    socket?.emit('subscribe', productId)
  }

  return (
    <WSContext.Provider value={{ socket, connected, lastPrice, subscribeToProduct }}>
      {children}
    </WSContext.Provider>
  )
}

export const useWebSocket = () => useContext(WSContext)
