// src/app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'

export const revalidate = 7200 // 2 часа

export async function generateStaticParams() {
  return [
    { slug: 'milk' },
    { slug: 'bread' },
    { slug: 'eggs' },
    { slug: 'meat' },
    { slug: 'fish' },
    { slug: 'vegetables' },
    { slug: 'fruits' },
    { slug: 'bakery' },
    { slug: 'dairy' },
    { slug: 'frozen' },
  ]
}

async function getProducts(slug: string) {
  // TODO: подключить к реальному API
  return []
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const products = await getProducts(params.slug)
  
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Категория: {params.slug}</h1>
      <ProductGrid products={products} />
    </div>
  )
}
