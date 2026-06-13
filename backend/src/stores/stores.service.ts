import { Injectable } from '@nestjs/common'
import stores from '../../config/stores.json'

@Injectable()
export class StoresService {
  getAllStores() {
    return stores.stores
  }

  getStoreById(id: string) {
    return stores.stores.find(s => s.id === id)
  }

  getStoresByProduct(product: string) {
    // TODO: реальный поиск через scraper
    return stores.stores.map(s => ({
      ...s,
      productPrice: Math.random() * 200 + 50,
    }))
  }
}
