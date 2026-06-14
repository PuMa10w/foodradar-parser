import { Controller, Post, Body } from '@nestjs/common'

@Controller('alerts')
export class AlertsController {
  constructor(private readonly alertsService: any) {}

  @Post()
  create(@Body() body: { productId: string; targetPrice: number }) {
    return this.alertsService.create(body.productId, body.targetPrice)
  }
}
