import { motion } from 'framer-motion'
import { Store } from '@/types'

const STORES: Store[] = [
  { id: '1', name: 'Пятёрочка', slug: 'pyaterochka', color: '#FF4444', rating: 4.2 },
  { id: '2', name: 'Перекрёсток', slug: 'perekrestok', color: '#FF6B00', rating: 4.3 },
  { id: '3', name: 'Ашан', slug: 'auchan', color: '#00B34F', rating: 4.0 },
  { id: '4', name: 'Лента', slug: 'lenta', color: '#0052CC', rating: 4.1 },
  { id: '5', name: 'Магнит', slug: 'magnit', color: '#FF0032', rating: 3.9 },
  { id: '6', name: 'ВкусВилл', slug: 'vkusvill', color: '#9D5EEF', rating: 4.4 },
  { id: '7', name: 'Metro', slug: 'metro', color: '#FFD300', rating: 4.2 },
  { id: '8', name: 'Globus', slug: 'globus', color: '#E30022', rating: 4.0 },
  { id: '9', name: 'О'Кей', slug: 'okay', color: '#003896', rating: 3.8 },
  { id: '10', name: 'Дикси', slug: 'dixy', color: '#D71920', rating: 3.7 },
  { id: '11', name: 'Азбука Вкуса', slug: 'azbukavkusa', color: '#FF6B00', rating: 4.1 },
  { id: '12', name: 'Самокат', slug: 'samokat', color: '#FF0080', rating: 4.3 },
  { id: '13', name: 'Яндекс Лавка', slug: 'yandex_lavka', color: '#FC0C44', rating: 4.2 },
  { id: '14', name: 'Верный', slug: 'vernij', color: '#FF6B00', rating: 3.6 },
  { id: '15', name: 'Светофор', slug: 'svetofor', color: '#00AA44', rating: 3.5 },
  { id: '16', name: 'Мираторг', slug: 'mirotorg', color: '#006633', rating: 3.8 },
  { id: '17', name: 'SPAR', slug: 'spar', color: '#FFCC00', rating: 3.9 },
  { id: '18', name: 'Fix Price', slug: 'fixprice', color: '#FF0032', rating: 3.6 },
  { id: '19', name: 'Улыбка Радуги', slug: 'ulybka_radugi', color: '#FF0000', rating: 3.7 },
  { id: '20', name: 'Карусель', slug: 'karusel', color: '#FF6600', rating: 3.6 },
]

export function StoresGrid() {
  return (
    <div className="mobile-grid">
      {STORES.map((store, i) => (
        <motion.div
          key={store.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="p-4 rounded-xl bg-card border border-border hover:border-primary transition"
        >
          <div className="flex items-center gap-3 mb-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: store.color }} />
            <h3 className="font-semibold">{store.name}</h3>
          </div>
          <div className="text-sm text-muted-foreground">
            Акции: {Math.floor(Math.random() * 50)} | Товаров: {Math.floor(Math.random() * 1000)}
          </div>
        </motion.div>
      ))}
    </div>
  )
}
