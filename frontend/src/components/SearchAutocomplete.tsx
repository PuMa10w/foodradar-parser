import { useState, useRef, useEffect } from 'react'
import { Search, X, TrendingUp } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface Suggestion {
  query: string
  count?: number
}

export function SearchAutocomplete({ onSelect }: { onSelect: (q: string) => void }) {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState<Suggestion[]>([])
  const [showSuggestions, setShowSuggestions] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  // Mock suggestions - заменить на Elasticsearch/Meilisearch
  const popularQueries = [
    { query: 'молоко', count: 15234 },
    { query: 'хлеб', count: 12050 },
    { query: 'яйца', count: 9876 },
    { query: 'йогурт', count: 8765 },
    { query: 'кефир', count: 7654 },
  ]

  useEffect(() => {
    if (query.length > 1) {
      const filtered = popularQueries.filter(q => 
        q.query.toLowerCase().includes(query.toLowerCase())
      )
      setSuggestions(filtered)
    }
  }, [query])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setShowSuggestions(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  return (
    <div ref={ref} className="relative w-full max-w-2xl mx-auto">
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onFocus={() => setShowSuggestions(true)}
          onKeyDown={e => e.key === 'Enter' && onSelect(query)}
          placeholder="Поиск товаров: молоко, хлеб, яйца..."
          className="w-full pl-12 pr-12 py-4 rounded-2xl bg-card/50 backdrop-blur border-2 border-border focus:border-primary transition"
        />
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-muted rounded"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <AnimatePresence>
        {showSuggestions && suggestions.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 w-full bg-card/80 backdrop-blur rounded-xl border border-border shadow-xl z-50"
          >
            {suggestions.map(s => (
              <button
                key={s.query}
                onClick={() => {
                  setQuery(s.query)
                  onSelect(s.query)
                  setShowSuggestions(false)
                }}
                className="w-full px-4 py-3 flex items-center gap-3 hover:bg-muted transition text-left"
              >
                <TrendingUp className="w-4 h-4 text-primary" />
                <span>{s.query}</span>
                <span className="ml-auto text-xs text-muted-foreground">{s.count}</span>
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
