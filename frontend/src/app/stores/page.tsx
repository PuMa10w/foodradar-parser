import { StoreCard } from '@/components/StoreCard'

export default function StoresPage() {
  const stores = [
    { name: 'Пятёрочка', rating: 4.3, promoCount: 156 },
    { name: 'Перекрёсток', rating: 4.5, promoCount: 234 },
    { name: 'Ашан', rating: 4.2, promoCount: 89 },
    { name: 'Лента', rating: 4.1, promoCount: 67 },
    { name: 'Магнит', rating: 4.0, promoCount: 120 },
  ]

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Магазины Москвы</h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stores.map(store => (
          <StoreCard key={store.name} {...store} />
        ))}
      </div>
    </div>
  )
}
