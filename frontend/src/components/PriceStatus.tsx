import { Clock, Check, AlertCircle } from 'lucide-react'

interface PriceStatusProps {
  lastUpdated: Date
  source: string
}

export function PriceStatus({ lastUpdated, source }: PriceStatusProps) {
  const minutesAgo = Math.floor((Date.now() - lastUpdated.getTime()) / 60000)
  
  const getStatus = () => {
    if (minutesAgo < 5) return { color: 'text-green-500', icon: Check, label: 'Актуально' }
    if (minutesAgo < 30) return { color: 'text-yellow-500', icon: Clock, label: 'Проверяется' }
    return { color: 'text-red-500', icon: AlertCircle, label: 'Требует обновления' }
  }

  const { color, icon: Icon, label } = getStatus()

  return (
    <div className={`flex items-center gap-1 text-xs ${color}`}>
      <Icon className="w-3 h-3" />
      <span>{label} • {minutesAgo} мин</span>
    </div>
  )
}
