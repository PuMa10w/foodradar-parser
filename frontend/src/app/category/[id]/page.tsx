import { Metadata } from 'next'

export const revalidate = 3600 // ISR: обновлять каждый час

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  return {
    title: `Категория | FoodRadar Moscow`,
  }
}

export default async function CategoryPage({ params }: { params: { id: string } }) {
  const products = await fetchCategoryProducts(params.id)

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Категория</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {products.map((p: any) => (
          <div key={p.id} className="p-4 rounded-xl bg-card border border-border">
            <h3>{p.name}</h3>
            <p>{p.price} ₽</p>
          </div>
        ))}
      </div>
    </div>
  )
}

async function fetchCategoryProducts(id: string) {
  return []
}
