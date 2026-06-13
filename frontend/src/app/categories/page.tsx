import Link from 'next/link'

export default function CategoriesPage() {
  const categories = [
    { id: 'milk', name: 'Молочные', icon: '🥛' },
    { id: 'bread', name: 'Хлеб', icon: '🍞' },
    { id: 'meat', name: 'Мясо', icon: '🥩' },
  ]

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Категории</h1>
      <div className="mobile-grid">
        {categories.map(cat => (
          <Link key={cat.id} href={`/category/${cat.id}`} className="p-6 rounded-xl bg-card border border-border text-center">
            <span className="text-4xl mb-2 block">{cat.icon}</span>
            <h3>{cat.name}</h3>
          </Link>
        ))}
      </div>
    </div>
  )
}
