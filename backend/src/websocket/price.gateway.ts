import { WebSocketGateway, WebSocketServer, SubscribeMessage } from '@nestjs/websockets'
import { Server, Socket } from 'socket.io'

@WebSocketGateway({
  cors: { origin: '*' },
  transports: ['websocket'],
})
export class PriceGateway {
  @WebSocketServer()
  server: Server

  private subscriptions: Map<string, string[]> = new Map()

  afterInit() {
    console.log('WebSocket server initialized on port 4000')
    // TODO: Подключить реальный scraper через RabbitMQ
  }

  @SubscribeMessage('subscribe')
  handleSubscribe(client: Socket, productId: string) {
    const subs = this.subscriptions.get(client.id) || []
    subs.push(productId)
    this.subscriptions.set(client.id, subs)
  }

  @SubscribeMessage('unsubscribe')
  handleUnsubscribe(client: Socket, productId: string) {
    const subs = this.subscriptions.get(client.id) || []
    this.subscriptions.set(client.id, subs.filter(id => id !== productId))
  }

  // Broadcast price updates
  broadcastPriceUpdate(productId: string, data: any) {
    this.server.to(`product-${productId}`).emit('price-update', data)
  }
}
