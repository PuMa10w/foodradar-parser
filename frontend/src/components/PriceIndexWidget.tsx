import { ArrowUp, ArrowDown } from 'lucide-react'
import { PriceIndex } from '@/types'

interface PriceIndexWidgetProps {
  data: PriceIndex[]
}

export function PriceIndexWidget({ data }: PriceIndexWidgetProps) {
  return (
    <div className="p-6 rounded-xl bg-card border border-border">
      <h2 className="text-xl font-semibold mb-4">Индекс продуктовой инфляции</h2>
      <div className="space-y-3">
        {data.map(item => (
          <div key={item.category} className="flex items-center justify-between">
            <span className="text-muted-foreground">{item.category}</span>
            <div className="flex items-center gap-2">
              <span className="font-medium">{item.value.toFixed(1)}</span>
              {item.trend === 'up' ? (
                <ArrowUp className="w-4 h-4 text-red-500" />
              ) : (
                <ArrowDown className="w-4 h-4 text-green-500" />
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
