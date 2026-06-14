import { MapPin, Navigation2 } from 'lucide-react'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export const revalidate = 3600 // 1 hour ISR

export default function MapPage() {
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null)

  useEffect(() => {
    navigator.geolocation.getCurrentPosition(pos => {
      setUserLocation({
        lat: pos.coords.latitude,
        lng: pos.coords.longitude,
      })
    })
  }, [])

  const openInMaps = () => {
    if (userLocation) {
      const url = `http://maps.apple.com/?daddr=${userLocation.lat},${userLocation.lng}&dirflg=r`
      window.open(url, '_blank')
    }
  }

  return (
    <div className="min-h-screen bg-background mobile-padding">
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold">Карта цен</h1>
        <button
          onClick={openInMaps}
          className="p-2 bg-primary/10 rounded-lg touch-target"
        >
          <Navigation2 className="w-5 h-5 text-primary" />
        </button>
      </div>

      {/* Mobile-first map */}
      <div className="relative h-[60vh] md:h-[600px] rounded-xl overflow-hidden mb-4">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
          <MapPin className="w-12 h-12 text-primary" />
        </div>
      </div>

      {/* Nearby stores list - mobile optimized */}
      <div className="space-y-2">
        {nearbyStores.map(store => (
          <motion.div
            key={store.id}
            whileTap={{ scale: 0.98 }}
            className="p-4 rounded-xl bg-card border border-border flex items-center justify-between"
          >
            <div>
              <div className="font-medium">{store.name}</div>
              <div className="text-sm text-muted-foreground">{store.distance} км</div>
            </div>
            <div className="text-right">
              <div className="text-primary font-bold">{store.price} ₽</div>
              <div className="text-xs text-muted-foreground">молоко</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}

const nearbyStores = [
  { id: '1', name: 'Пятёрочка', distance: 0.5, price: 89.9 },
  { id: '2', name: 'Магнит', distance: 1.2, price: 85.5 },
  { id: '3', name: 'Перекрёсток', distance: 2.0, price: 92.0 },
]
