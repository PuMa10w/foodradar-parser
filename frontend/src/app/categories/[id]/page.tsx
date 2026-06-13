export const revalidate = 7200 // 2 hours ISR

interface Product {
  id: string
  name: string
  price: number
  oldPrice?: number
  storeName: string
}

// Mock - replace with real API
async function fetchCategoryProducts(category: string): Promise<Product[]> {
  return []
}

export default async function CategoryPage({ params }: { params: { id: string } }) {
  const products = await fetchCategoryProducts(params.id)

  return (
    <div className="container mx-auto py-8 mobile-padding">
      <h1 className="text-3xl font-bold mb-6">
        {params.id === 'dairy' ? 'Молочные продукты' : params.id}
      </h1>

      <div className="mobile-grid">
        {products.map(p => (
          <div key={p.id} className="p-4 rounded-xl bg-card border border-border">
            <h3 className="font-semibold mb-2">{p.name}</h3>
            <p className="text-primary font-bold">{p.price} ₽</p>
            <p className="text-sm text-muted-foreground">{p.storeName}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
