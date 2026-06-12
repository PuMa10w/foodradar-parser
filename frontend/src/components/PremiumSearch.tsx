import { useState, useEffect } from 'react'
import { Search, X, Filter } from 'lucide-react'
import { useSearchProducts } from '@/hooks/use-products'
import { motion, AnimatePresence } from 'framer-motion'

export function PremiumSearch() {
  const [query, setQuery] = useState('')
  const [showFilters, setShowFilters] = useState(false)
  const { data, isLoading } = useSearchProducts(query, true)

  return (
    <div className="relative max-w-3xl mx-auto">
      <div className="relative">
        <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск товаров: молоко, хлеб, яйца..."
          className="w-full pl-14 pr-44 py-5 rounded-2xl bg-card/50 backdrop-blur border-2 border-border focus:border-primary transition-all text-lg"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-28 top-1/2 -translate-y-1/2 p-2 hover:bg-muted rounded-lg transition"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-3 bg-primary/10 text-primary rounded-xl hover:bg-primary/20 transition"
        >
          <Filter className="w-5 h-5" />
        </button>
      </div>

      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="mt-4 p-4 bg-card/30 rounded-xl border border-border"
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-sm">
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" /> Пятёрочка
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" /> Перекрёсток
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" /> Магнит
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" className="rounded" /> Ашан
              </label>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
