import { Search } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-4xl"
      >
        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Сравнивайте цены в{' '}
          <span className="text-primary">20 магазинах</span> Москвы в{' '}
          <span className="text-secondary">реальном времени</span>
        </h1>
        <p className="text-xl text-muted-foreground mb-12">
          AI-платформа для мониторинга цен, акций и спецпредложений. Экономьте на покупках.
        </p>

        <div className="relative max-w-2xl mx-auto">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Введите название товара: молоко, сыр, яйца..."
            className="w-full pl-12 pr-32 py-4 rounded-xl bg-card border border-border text-lg focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-primary text-white rounded-lg font-medium">
            Найти
          </button>
        </div>
      </motion.div>
    </div>
  )
}