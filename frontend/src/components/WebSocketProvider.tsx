import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

const WebSocketContext = createContext<{ socket: WebSocket | null }>({ socket: null })

export function WebSocketProvider({ children }: { children: ReactNode }) {
  const [socket, setSocket] = useState<WebSocket | null>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    
    const ws = new WebSocket(process.env.NEXT_PUBLIC_WS_URL || 'ws://localhost:4000')
    
    ws.onopen = () => console.log('WS connected')
    ws.onclose = () => console.log('WS disconnected')
    
    setSocket(ws)
    
    return () => ws.close()
  }, [])

  return (
    <WebSocketContext.Provider value={{ socket }}>
      {children}
    </WebSocketContext.Provider>
  )
}

export function useWebSocket() {
  return useContext(WebSocketContext)
}
