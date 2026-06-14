import { useState } from 'react'
import { Filter, X, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface FiltersProps {
  stores: string[]
  categories: string[]
  onFilter: (filters: any) => void
}

export function AdvancedFilters({ stores, categories, onFilter }: FiltersProps) {
  const [open, setOpen] = useState(false)
  const [selectedStores, setSelectedStores] = useState<string[]>([])
  const [selectedCategories, setSelectedCategories] = useState<string[]>([])
  const [maxDistance, setMaxDistance] = useState(2)

  const applyFilters = () => {
    onFilter({ stores: selectedStores, categories: selectedCategories, maxDistance })
    setOpen(false)
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-4 py-2 bg-card border border-border rounded-lg text-sm"
      >
        <Filter className="w-4 h-4" />
        Фильтры
        {(selectedStores.length > 0 || selectedCategories.length > 0) && (
          <span className="bg-primary text-white w-5 h-5 rounded-full text-xs flex items-center justify-center">
            {selectedStores.length + selectedCategories.length}
          </span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full mt-2 right-0 w-80 bg-card border border-border rounded-xl p-4 shadow-xl z-50"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Фильтры</h3>
              <button onClick={() => setOpen(false)} className="p-1">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Магазины</label>
                <div className="max-h-40 overflow-y-auto space-y-2">
                  {stores.map(store => (
                    <label key={store} className="flex items-center gap-2 text-sm">
                      <input
                        type="checkbox"
                        checked={selectedStores.includes(store)}
                        onChange={e => {
                          if (e.target.checked) {
                            setSelectedStores([...selectedStores, store])
                          } else {
                            setSelectedStores(selectedStores.filter(s => s !== store))
                          }
                        }}
                        className="rounded"
                      />
                      {store}
                    </label>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Категории</label>
                <select
                  multiple
                  value={selectedCategories}
                  onChange={e => {
                    const values = Array.from(e.target.selectedOptions).map(o => o.value)
                    setSelectedCategories(values)
                  }}
                  className="w-full p-2 rounded-lg bg-background border border-border text-sm"
                >
                  {categories.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">
                  Радиус: {maxDistance} км
                </label>
                <input
                  type="range"
                  min="0.5"
                  max="10"
                  step="0.5"
                  value={maxDistance}
                  onChange={e => setMaxDistance(parseFloat(e.target.value))}
                  className="w-full"
                />
              </div>

              <button
                onClick={applyFilters}
                className="w-full py-2 bg-primary text-white rounded-lg font-medium"
              >
                Применить
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
