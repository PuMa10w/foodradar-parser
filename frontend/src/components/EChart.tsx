import { useEffect, useRef } from 'react'
import * as echarts from 'echarts'

interface EChartProps {
  option: any
  height?: number
}

export function EChart({ option, height = 300 }: EChartProps) {
  const chartRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!chartRef.current) return

    const chart = echarts.init(chartRef.current)
    chart.setOption(option)

    const handleResize = () => chart.resize()
    window.addEventListener('resize', handleResize)

    return () => {
      chart.dispose()
      window.removeEventListener('resize', handleResize)
    }
  }, [option])

  return (
    <div 
      ref={chartRef} 
      style={{ width: '100%', height: `${height}px` }}
      className="rounded-xl overflow-hidden"
    />
  )
}
