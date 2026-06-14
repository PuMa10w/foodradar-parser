import { Injectable } from '@nestjs/common'

@Injectable()
export class AlertsService {
  private alerts: Map<string, { target: number; userId: string }> = new Map()

  create(productId: string, targetPrice: number, userId?: string) {
    const id = `${productId}-${targetPrice}`
    this.alerts.set(id, { target: targetPrice, userId: userId || 'anonymous' })
    return { id, targetPrice }
  }

  checkPrice(productId: string, currentPrice: number) {
    for (const [id, alert] of this.alerts.entries()) {
      if (id.startsWith(productId) && currentPrice <= alert.target) {
        // TODO: отправить уведомление
        this.alerts.delete(id)
      }
    }
  }
}
