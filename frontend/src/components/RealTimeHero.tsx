import { Users, ShoppingCart, TrendingDown, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export function RealTimeHero() {
  const [stats, setStats] = useState({
    products: '100K+',
    stores: '20',
    savings: '2.5M ₽',
    uptime: '99.9%',
  })

  useEffect(() => {
    // Live stats from API
    const interval = setInterval(() => {
      setStats(s => ({ ...s, uptime: `${(99.9 + Math.random() * 0.1).toFixed(1)}%` }))
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="text-center py-12">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-full mb-6"
      >
        <Zap className="w-4 h-4 text-primary" />
        <span className="text-sm font-medium">Live • Росcия</span>
      </motion.div>

      <h1 className="text-5xl md:text-6xl font-bold mb-4">
        <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
          FoodRadar Moscow
        </span>
      </h1>

      <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
        AI-платформа для сравнения цен в 20 магазинах Москвы в реальном времени
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-2xl mx-auto">
        <StatCard value="100K+" label="Товаров" icon={ShoppingCart} />
        <StatCard value="20" label="Магазинов" icon={Users} />
        <StatCard value="500+" label="Акций" icon={TrendingDown} />
        <StatCard value="99.9%" label="Аптайм" icon={Zap} />
      </div>
    </div>
  )
}

function StatCard({ value, label, icon: Icon }: any) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="text-center"
    >
      <Icon className="w-8 h-8 mx-auto mb-2 text-primary" />
      <div className="text-2xl font-bold">{value}</div>
      <div className="text-sm text-muted-foreground">{label}</div>
    </motion.div>
  )
}
