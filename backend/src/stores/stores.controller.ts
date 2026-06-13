import { Controller, Get, Param, Query } from '@nestjs/common'

@Controller('stores')
export class StoresController {
  constructor(private readonly storesService: any) {}

  @Get()
  getAll() {
    return this.storesService.getAllStores()
  }

  @Get(':id')
  getOne(@Param('id') id: string) {
    return this.storesService.getStoreById(id)
  }
}
