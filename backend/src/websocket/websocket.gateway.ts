// src/websocket/websocket.gateway.ts
import { WebSocketGateway, WebSocketServer, SubscribeMessage } from '@nestjs/websockets'
import { Server } from 'socket.io'

@WebSocketGateway({ cors: { origin: '*' } })
export class PriceGateway {
  @WebSocketServer()
  server: Server

  // Отправка обновления цены
  sendPriceUpdate(productId: string, price: number) {
    this.server.emit(`price-${productId}`, { productId, price, timestamp: new Date() })
  }

  // Подписка на товар
  @SubscribeMessage('subscribe-price')
  handleSubscribe(client: any, productId: string) {
    client.join(`product-${productId}`)
  }
}
