import { useSearchParams } from 'next/navigation'
import { ProductGroupCard } from '@/components/ProductGroupCard'
import { GridSkeleton } from '@/components/Skeleton'
import { AnimatedProductList } from '@/components/AnimatedProductList'
import { AdvancedFilters } from '@/components/AdvancedFilters'
import { PullToRefresh } from '@/components/PullToRefresh'
import { useState, useEffect, Suspense } from 'react'

export const revalidate = 7200

export default function ResultsPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    setLoading(true)
    // Mock - заменить на реальный API
    setProducts([
      {
        id: 'milk',
        name: 'Молоко 3.2%',
        prices: [
          { storeId: '1', storeName: 'Пятёрочка', price: 89.9, inStock: true, distance: 0.5 },
          { storeId: '2', storeName: 'Магнит', price: 85.5, inStock: true, distance: 1.2 },
        ],
      },
    ])
    setLoading(false)
  }

  const refresh = async () => {
    await fetchProducts()
  }

  useEffect(() => {
    fetchProducts()
  }, [query])

  return (
    <PullToRefresh onRefresh={refresh}>
      <div className="container mx-auto py-8 mobile-padding">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">
            {query ? `Результаты: ${query}` : 'Поиск товаров'}
          </h1>
          <AdvancedFilters 
            stores={['Пятёрочка', 'Магнит', 'Перекрёсток']}
            categories={['Молочное', 'Мясо', 'Хлеб', 'Напитки']}
            onFilter={() => {}}
          />
        </div>

        {loading ? (
          <GridSkeleton count={3} />
        ) : (
          <AnimatedProductList>
            {products.map(p => (
              <ProductGroupCard key={p.id} product={p} />
            ))}
          </AnimatedProductList>
        )}
      </div>
    </PullToRefresh>
  )
}
