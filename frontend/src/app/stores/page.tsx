import { STORES } from '@/data/stores'

export default function StoresPage() {
  return (
    <div className="container mx-auto py-6 px-4">
      <h1 className="text-2xl font-bold mb-6">Все магазины</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {STORES.map(store => (
          <div
            key={store.id}
            className="p-4 rounded-xl bg-card border border-border flex flex-col items-center"
          >
            <div
              className="w-12 h-12 rounded-xl mb-3"
              style={{ backgroundColor: store.color }}
            />
            <span className="text-sm font-medium text-center">{store.name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
