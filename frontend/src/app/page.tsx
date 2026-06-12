import { Search } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import Link from 'next/link'

export default function Home() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 100], [1, 0])

  return (
    <div className="min-h-screen bg-background">
      <motion.section
        style={{ opacity }}
        className="relative flex flex-col items-center justify-center min-h-[80vh] px-4"
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse delay-1000" />
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative z-10 text-center max-w-4xl"
        >
          <h1 className="text-6xl md:text-7xl font-bold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              FoodRadar Moscow
            </span>
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground mb-12">
            AI-платформа для сравнения цен в 20 магазинах Москвы
          </p>

          <div className="relative max-w-2xl mx-auto mb-16">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-6 h-6 text-muted-foreground" />
            <input
              type="text"
              placeholder="Название товара: молоко, сыр, яйца..."
              className="w-full pl-16 pr-40 py-5 rounded-2xl bg-card border-2 border-border text-lg focus:outline-none focus:ring-2 focus:ring-primary transition-all"
            />
            <button className="absolute right-3 top-1/2 -translate-y-1/2 px-8 py-3 bg-primary text-white rounded-xl font-semibold hover:bg-primary/90 transition transform hover:scale-105">
              Найти
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[{ value: '100K+', label: 'Товаров' }, { value: '20', label: 'Магазинов' }, { value: '500+', label: 'Акций' }, { value: '24/7', label: 'Мониторинг' }].map(stat => (
              <div key={stat.label} className="text-center">
                <div className="text-4xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.section>

      <section className="py-20 px-4 bg-card/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Возможности</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard
              icon="🛒"
              title="Умная корзина"
              desc="Сравнение цен по всем магазинам за 1 секунду"
              href="/cart"
            />
            <FeatureCard
              icon="📊"
              title="Карта цен"
              desc="Выгодные предложения на интерактивной карте"
              href="/map"
            />
            <FeatureCard
              icon="🔔"
              title="Ценовые оповещения"
              desc="Сообщим, когда цена достигнет цели"
              href="/"
            />
          </div>
        </div>
      </section>
    </div>
  )
}

function FeatureCard({ icon, title, desc, href }: { icon: string; title: string; desc: string; href: string }) {
  return (
    <Link href={href}>
      <motion.div
        whileHover={{ y: -5, scale: 1.02 }}
        className="p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all cursor-pointer"
      >
        <div className="text-4xl mb-4">{icon}</div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-muted-foreground">{desc}</p>
      </motion.div>
    </Link>
  )
}
