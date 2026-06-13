// src/app/product/[id]/page.tsx
export const revalidate = 3600 // 1 час

async function getProduct(id: string) {
  // ISR обновление цены товара
  return {
    id,
    name: 'Product',
    price: 0,
    priceHistory: [],
  }
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getProduct(params.id)
  
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <PriceHistory data={product.priceHistory} />
    </div>
  )
}
