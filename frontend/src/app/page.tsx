import { ShoppingCart, TrendingDown, MapPin, Zap } from 'lucide-react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { UltraHero } from '@/components/UltraHero'

export const revalidate = 3600

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <UltraHero />

      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="py-24 px-4 relative"
      >
        <div className="absolute inset-0 bg-card/30 rounded-3xl mx-4" />
        
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">
              Возможности платформы
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Всё для максимальной экономии на продуктах
            </p>
          </div>

          <div className="mobile-grid">
            <FeatureGridItem
              icon={ShoppingCart}
              title="Умная корзина"
              desc="Сравнение цен по 20 магазинам за секунду"
              href="/cart"
            />
            <FeatureGridItem
              icon={TrendingDown}
              title="AI прогноз"
              desc="Прогноз цен и оптимальное время покупки"
              href="/assistant"
            />
            <FeatureGridItem
              icon={MapPin}
              title="Карта цен"
              desc="Лучшие предложения рядом с вас"
              href="/map"
            />
            <FeatureGridItem
              icon={Zap}
              title="Price Alerts"
              desc="Уведомления о падении цен"
              href="/notifications"
            />
          </div>
        </div>
      </motion.section>
    </div>
  )
}

function FeatureGridItem({ icon: Icon, title, desc, href }: any) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ y: -10, scale: 1.02 }}
        className="p-8 rounded-2xl bg-card/50 border border-border hover:border-primary/30 transition-all group"
      >
        <div className="p-4 bg-primary/10 rounded-xl w-fit mb-4 group-hover:bg-primary/20 transition-all">
          <Icon className="w-8 h-8 text-primary" />
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground">{desc}</p>
      </motion.div>
    </Link>
  )
}
