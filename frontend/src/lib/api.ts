import { GraphQLClient } from 'graphql-request'

const client = new GraphQLClient(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000/graphql')

export async function searchProducts(query: string, category?: string) {
  const query_ = \`
    query Search($query: String!, $category: String) {
      searchProducts(query: $query, category: $category) {
        product {
          id
          name
          price
          oldPrice
          discount
          inStock
        }
        store {
          id
          name
        }
      }
    }
  \`
  return client.request(query_, { query, category })
}

export async function getMoscowPriceIndex() {
  const query = \`
    query {
      moscowPriceIndex {
        category
        value
        changePercent
        trend
      }
    }
  \`
  return client.request(query)
}
