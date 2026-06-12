# API Reference

## GraphQL API

### Products

\`\`\`graphql
query SearchProducts($query: String!, $limit: Int) {
  searchProducts(query: $query, limit: $limit) {
    id
    name
    price
    oldPrice
    discount
    inStock
    store {
      id
      name
      rating
    }
  }
}

mutation CreatePriceAlert($productId: ID!, $targetPrice: Float!) {
  createPriceAlert(productId: $productId, targetPrice: $targetPrice) {
    id
    targetPrice
  }
}
\`\`\`

## REST API

### GET /health
Health check endpoint

### GET /metrics  
Prometheus метрики

### POST /api/notifications/subscribe
Подписка на push-уведомления

## WebSocket

\`\`\`
ws://api.foodradar.moscow/ws
\`\`\`

Events:
- \`price-updated\` — обновление цены на товар
- \`promo-alert\` — новые акции
- \`cart-update\` — изменение корзины
