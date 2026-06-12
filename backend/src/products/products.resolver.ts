import { Resolver, Query, Args } from '@nestjs/graphql'
import { ProductsService } from './products.service'

@Resolver()
export class ProductsResolver {
  constructor(private readonly productsService: ProductsService) {}

  @Query(() => String)
  async searchProducts(
    @Args('query', { type: () => String }) query: string,
    @Args('category', { type: () => String, nullable: true }) category?: string,
    @Args('limit', { type: () => Number, defaultValue: 20 }) limit: number,
  ) {
    return this.productsService.searchProducts(query, category, limit)
  }
}
