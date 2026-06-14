import { useState } from 'react'
import { Bell, BellRing } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

interface PriceAlertProps {
  productId: string
  currentPrice: number
}

export function PriceAlert({ productId, currentPrice }: PriceAlertProps) {
  const [targetPrice, setTargetPrice] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)

  const subscribe = async () => {
    const target = parseFloat(targetPrice)
    if (isNaN(target) || target >= currentPrice) return

    // TODO: отправить на сервер
    await fetch('/api/alerts', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, targetPrice: target }),
    })

    setIsSubscribed(true)
  }

  return (
    <div className="mt-4">
      <AnimatePresence>
        {!isSubscribed ? (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="flex items-center gap-3"
          >
            <input
              type="number"
              value={targetPrice}
              onChange={e => setTargetPrice(e.target.value)}
              placeholder="Цель (руб)"
              className="w-24 px-3 py-2 rounded-lg bg-card border border-border"
            />
            <button
              onClick={subscribe}
              disabled={!targetPrice || parseFloat(targetPrice) >= currentPrice}
              className="px-4 py-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition disabled:opacity-50"
            >
              <Bell className="w-4 h-4 inline mr-1" />
              Установить оповещение
            </button>
          </motion.div>
        ) : (
          <div className="flex items-center gap-2 text-green-500">
            <BellRing className="w-4 h-4" />
            <span>Оповещение установлено! Цена {targetPrice} ₽</span>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
