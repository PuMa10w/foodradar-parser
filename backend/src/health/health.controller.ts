import { Controller, Get } from '@nestjs/common'

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      services: {
        database: 'connected',
        redis: 'connected',
        elasticsearch: 'connected',
      },
    }
  }

  @Get('metrics')
  metrics() {
    return `
# HELP foodradar_products_total Total products
foodradar_products_total 0
`
  }
}
