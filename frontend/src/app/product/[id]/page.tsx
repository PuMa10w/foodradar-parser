import { useState } from 'react'
import { motion } from 'framer-motion'
import { ShoppingCart, TrendingDown, Bell, Share2, Clock, MapPin } from 'lucide-react'
import { EChart } from '@/components/EChart'
import { PriceStatus } from '@/components/PriceStatus'
import { PushNotificationButton } from '@/components/PushNotificationButton'

export const revalidate = 7200

export default function PremiumProductPage({ product }: { product: any }) {
  const [showChart, setShowChart] = useState(true)

  return (
    <div className="min-h-screen bg-background">
      {/* Hero section with glass effect */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 blur-3xl" />
        
        <div className="relative container mx-auto px-4 py-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col lg:flex-row gap-8"
          >
            {/* Product image */}
            <div className="flex-shrink-0">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="w-64 h-64 bg-card rounded-3xl border border-border overflow-hidden"
              >
                <img 
                  src={product.image || '/placeholder-product.png'} 
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            </div>

            {/* Product info */}
            <div className="flex-1">
              <h1 className="text-4xl font-bold mb-2">{product.name}</h1>
              
              <div className="flex items-baseline gap-4 mb-4">
                <span className="text-5xl font-bold text-primary">{product.bestPrice} ₽</span>
                {product.discount > 0 && (
                  <div className="flex items-center gap-2">
                    <span className="text-lg text-green-500">-{product.discount}%</span>
                    <span className="text-lg text-muted-foreground line-through">
                      {product.oldPrice} ₽
                    </span>
                  </div>
                )}
              </div>

              <PriceStatus lastUpdated={new Date(product.updatedAt)} source={product.bestStore} />

              {/* Actions */}
              <div className="flex gap-3 mt-6">
                <button className="flex-1 h-14 bg-primary text-white rounded-xl font-medium flex items-center justify-center gap-2 hover:bg-primary/90 transition">
                  <ShoppingCart className="w-5 h-5" />
                  Добавить в корзину
                </button>
                <PushNotificationButton />
                <button className="p-4 bg-muted rounded-xl">
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Price chart */}
      {showChart && (
        <section className="container mx-auto px-4 py-8">
          <h2 className="text-2xl font-bold mb-4">Динамика цены</h2>
          <div className="bg-card rounded-2xl p-6 border border-border">
            <EChart option={{
              tooltip: { trigger: 'axis' },
              xAxis: { type: 'category', data: product.history.map((h: any) => h.date) },
              yAxis: { type: 'value' },
              series: [{
                data: product.history.map((h: any) => h.price),
                type: 'line',
                smooth: true,
                lineStyle: { color: '#3B82F6', width: 3 },
                areaStyle: { color: 'rgba(59, 130, 246, 0.2)' },
              }],
            }} />
          </div>
        </section>
      )}

      {/* Store comparison */}
      <section className="container mx-auto px-4 py-8">
        <h2 className="text-2xl font-bold mb-4">Цены в магазинах</h2>
        <div className="space-y-3">
          {product.stores.map((s: any) => (
            <motion.div
              key={s.id}
              whileHover={{ x: 4 }}
              className="p-4 rounded-xl bg-card border border-border flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full bg-primary" />
                <span className="font-medium">{s.name}</span>
                {s.distance && (
                  <span className="text-sm text-muted-foreground flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    {s.distance} км
                  </span>
                )}
              </div>
              <div className="text-right">
                <div className="font-bold text-lg">{s.price} ₽</div>
                {!s.inStock && (
                  <span className="text-xs text-red-500">Нет в наличии</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* AI Forecast */}
      <section className="container mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-2xl p-6">
          <h3 className="font-bold text-lg mb-2">AI прогноз:</h3>
          <p className="text-muted-foreground">
            Цена снизится до <span className="text-green-500 font-medium">{product.forecast?.predicted || '—'} ₽</span> через неделю
          </p>
        </div>
      </section>
    </div>
  )
}
