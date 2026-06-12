import { Line } from 'react-chartjs-2'

interface PriceHistoryProps {
  data: { date: string; price: number }[]
}

export function PriceHistory({ data }: PriceHistoryProps) {
  const chartData = {
    labels: data.map(d => d.date),
    datasets: [{
      label: 'Цена',
      data: data.map(d => d.price),
      borderColor: '#3B82F6',
      tension: 0.3,
    }]
  }

  return (
    <div className="p-4 rounded-xl bg-card border border-border">
      <h3 className="font-semibold mb-4">История цены</h3>
      <div className="h-48">
        <Line data={chartData} />
      </div>
    </div>
  )
}
