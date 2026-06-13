import categories from '@/data/categories.json'
import Link from 'next/link'

export default function CategoriesPage() {
  return (
    <div className="container mx-auto py-6 px-4">
      <h1 className="text-2xl font-bold mb-6">Все категории</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(categories.categories).map(([key, cat]) => (
          <Link key={key} href={`/category/${key}`}>
            <div className="p-4 rounded-xl bg-card border border-border hover:border-primary active:scale-95 transition">
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl">{cat.icon}</span>
                <span className="font-semibold">{cat.title}</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {cat.items.slice(0, 3).map((item: string) => (
                  <span key={item} className="text-xs px-2 py-1 bg-muted rounded">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
