import { ShoppingCart, TrendingDown, MapPin, Zap, Bell } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { SearchAutocomplete } from '@/components/SearchAutocomplete'
import { RealTimeHero } from '@/components/RealTimeHero'

export const revalidate = 3600

export default function Home() {
  const handleSearch = (query: string) => {
    window.location.href = `/search?q=${encodeURIComponent(query)}`
  }

  return (
    <div className="min-h-screen bg-background">
      <section className="relative flex flex-col items-center justify-center min-h-[80vh] px-4">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center max-w-4xl"
        >
          <RealTimeHero />

          <div className="mt-8 mb-16">
            <SearchAutocomplete onSelect={handleSearch} />
          </div>
        </motion.div>
      </section>

      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Возможности платформы</h2>
          <div className="mobile-grid">
            <FeatureCard
              icon={<ShoppingCart className="w-8 h-8" />}
              title="Умная корзина"
              description="Сравнение цен по всем магазинам за секунду"
              href="/cart"
            />
            <FeatureCard
              icon={<TrendingDown className="w-8 h-8" />}
              title="AI-прогноз цен"
              description="Прогноз снижения цен на товары"
              href="/assistant"
            />
            <FeatureCard
              icon={<MapPin className="w-8 h-8" />}
              title="Карта цен"
              description="Анализ цен по районам Москвы"
              href="/map"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, description, href }: any) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ y: -5, scale: 1.02 }}
        className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all cursor-pointer"
      >
        <div className="text-primary mb-4">{icon}</div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </motion.div>
    </Link>
  )
}
