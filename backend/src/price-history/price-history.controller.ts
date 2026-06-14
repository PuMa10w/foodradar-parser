import { Controller, Get, Param } from '@nestjs/common'

@Controller('price-history')
export class PriceHistoryController {
  @Get(':productId')
  getHistory(@Param('productId') productId: string) {
    // TODO: реальные данные из PostgreSQL
    return {
      productId,
      history: [
        { date: '2024-06-01', price: 95.0 },
        { date: '2024-06-08', price: 89.9 },
        { date: '2024-06-15', price: 87.5 },
      ],
      forecast: [
        { date: '2024-06-22', predicted: 85.0 },
      ],
    }
  }
}
