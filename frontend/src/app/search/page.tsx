import { useSearchParams } from 'next/navigation'
import { ProductGroupCard } from '@/components/ProductGroupCard'
import { SearchAutocomplete } from '@/components/SearchAutocomplete'
import { useEffect, useState } from 'react'

export const revalidate = 7200 // 2 hours ISR

export default function SearchPage() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  const [products, setProducts] = useState<any[]>([])

  useEffect(() => {
    if (query) {
      // Mock - заменить на реальный API
      setProducts([
        {
          id: 'milk-1',
          name: 'Молоко 3.2%',
          prices: [
            { storeId: 'pyaterochka', storeName: 'Пятёрочка', price: 89.9, inStock: true },
            { storeId: 'magnit', storeName: 'Магнит', price: 92.5, inStock: true },
            { storeId: 'perekrestok', storeName: 'Перекрёсток', price: 95.0, inStock: true },
          ],
        },
      ])
    }
  }, [query])

  return (
    <div className="container mx-auto py-8 mobile-padding">
      <h1 className="text-3xl font-bold mb-2">Результаты поиска: {query}</h1>
      
      <div className="mb-6">
        <SearchAutocomplete onSelect={(q) => window.location.href = `/search?q=${q}`} />
      </div>

      <div className="space-y-4">
        {products.map(p => (
          <ProductGroupCard key={p.id} product={p} />
        ))}
      </div>
    </div>
  )
}
