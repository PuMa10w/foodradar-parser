import { Search, ShoppingCart, TrendingDown, MapPin } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { SearchAutocomplete } from '@/components/SearchAutocomplete'

export default function Home() {
  const handleSearch = (query: string) => {
    window.location.href = `/search?q=${encodeURIComponent(query)}`
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="relative flex flex-col items-center justify-center min-h-[80vh] px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/20 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/20 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="relative z-10 text-center max-w-4xl mx-auto"
        >
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-6">
            Сравнивайте цены в{' '}
            <span className="text-primary">20 магазинах</span> Москвы в{' '}
            <span className="text-secondary">реальном времени</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-12">
            AI-платформа для мониторинга цен, акций и спецпредложений. Экономьте на покупках продуктов.
          </p>

          <SearchAutocomplete onSelect={handleSearch} />

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16">
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">100K+</div>
              <div className="text-sm text-muted-foreground">Товаров в базе</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">20</div>
              <div className="text-sm text-muted-foreground">Магазинов</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Активных акций</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-secondary">24/7</div>
              <div className="text-sm text-muted-foreground">Обновление данных</div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="py-20 px-4 bg-card/50">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Возможности платформы</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard
              icon={<ShoppingCart className="w-8 h-8" />}
              title="Умная корзина"
              description="Сравнение стоимости покупок по всем магазинам и подсчёт выгоды"
            />
            <FeatureCard
              icon={<TrendingDown className="w-8 h-8" />}
              title="AI-прогноз цен"
              description="Прогноз снижения цен на товары, чтобы купить вовремя"
            />
            <FeatureCard
              icon={<MapPin className="w-8 h-8" />}
              title="Карта цен Москвы"
              description="Анализ цен по районам и ближайшие выгодные магазины"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all cursor-pointer"
    >
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </motion.div>
  )
}
