// src/lib/websocket.ts
class PriceWebSocket {
  private ws: WebSocket | null = null
  private reconnectAttempts = 0

  connect(productId: string, onUpdate: (data: any) => void) {
    this.ws = new WebSocket(`${process.env.NEXT_PUBLIC_WS_URL}/prices/${productId}`)

    this.ws.onmessage = (event) => {
      const data = JSON.parse(event.data)
      onUpdate(data)
    }

    this.ws.onclose = () => {
      if (this.reconnectAttempts < 5) {
        setTimeout(() => this.connect(productId, onUpdate), 1000 * this.reconnectAttempts)
        this.reconnectAttempts++
      }
    }
  }

  disconnect() {
    this.ws?.close()
    this.ws = null
  }
}

export const priceWS = new PriceWebSocket()
