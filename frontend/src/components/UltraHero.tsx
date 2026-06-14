import { Search, Zap, TrendingDown, MapPin, ShoppingCart } from 'lucide-react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { SearchAutocomplete } from './SearchAutocomplete'

export function UltraHero() {
  const { scrollY } = useScroll()
  const opacity = useTransform(scrollY, [0, 100], [1, 0])
  const scale = useTransform(scrollY, [0, 100], [1, 0.95])

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 120, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-40 -left-40 w-80 h-80 bg-secondary/5 rounded-full blur-3xl"
        />
      </div>

      <motion.div
        style={{ opacity, scale }}
        className="relative z-10 text-center max-w-4xl px-4"
      >
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur rounded-full mb-6 border border-white/10">
            <Zap className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium text-primary">Live • 20 магазинов • AI мониторинг</span>
          </div>

          <h1 className="text-6xl md:text-7xl lg:text-8xl font-black tracking-tight mb-6">
            <span className="bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent bg-size-200 animate-gradient">
              FoodRadar
            </span>
            <br />
            <span className="text-foreground/80 text-4xl md:text-5xl lg:text-6xl">Moscow</span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground mb-10 max-w-2xl mx-auto">
            Сравнивайте цены в 20 магазинах Москвы в режиме реального времени. 
            Экономьте до 30% на продуктах.
          </p>
        </motion.div>

        <SearchAutocomplete onSelect={(q) => window.location.href = `/search?q=${q}`} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-16"
        >
          {[ 
            { icon: ShoppingCart, value: '100K+', label: 'Товаров' },
            { icon: MapPin, value: '20', label: 'Магазинов' },
            { icon: TrendingDown, value: '500+', label: 'Акций' },
            { icon: Zap, value: '24/7', label: 'Мониторинг' },
          ].map(stat => (
            <div key={stat.label} className="text-center">
              <stat.icon className="w-8 h-8 mx-auto mb-2 text-primary" />
              <div className="text-3xl font-bold text-primary">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}
