import { Injectable } from '@nestjs/common'

@Injectable()
export class AssistantService {
  async processQuery(query: string): Promise<string> {
    // TODO: интеграция с OpenAI/LLM
    if (query.includes('корзину')) {
      return this.buildBasket(query)
    }
    if (query.includes('дешевле') || query.includes('найди')) {
      return this.findProduct(query)
    }
    return 'Попробуйте: "Собери корзину на неделю для семьи до 6000 руб"'
  }

  private async buildBasket(query: string): Promise<string> {
    // TODO: реальная логика подбора продуктов
    return JSON.stringify({
      total: 5432,
      items: ['молоко', 'хлеб', 'яйца', 'масло'],
      stores: ['Пятёрочка', 'Магнит'],
    })
  }

  private async findProduct(query: string): Promise<string> {
    return JSON.stringify({
      product: 'молоко 3.2%',
      price: 89.9,
      store: 'Пятёрочка',
    })
  }
}
