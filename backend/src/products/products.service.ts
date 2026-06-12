import { Injectable } from '@nestjs/common'

@Injectable()
export class ProductsService {
  async searchProducts(query: string, category?: string, limit = 20) {
    // TODO: implement with real store APIs
    return [
      {
        id: '1',
        name: 'Молоко 3.2% ' + query,
        price: 89.9,
        oldPrice: 99.9,
        discount: 10,
        inStock: true,
        store: { id: '1', name: 'Пятёрочка', slug: 'pyaterochka' }
      }
    ]
  }
}
