import { useEffect } from 'react'
import { useWebSocket } from './WebSocketProvider'
import { useHaptic } from '@/hooks/use-haptic'

export function usePriceAlerts(targetPrice: number, onTrigger: () => void) {
  const { lastPrice } = useWebSocket()
  const { notification } = useHaptic()

  useEffect(() => {
    if (lastPrice && lastPrice.price <= targetPrice) {
      notification('success')
      onTrigger()
      
      // Send push notification
      if ('serviceWorker' in navigator && 'PushManager' in window) {
        navigator.serviceWorker.ready.then(reg => {
          reg.showNotification('FoodRadar', {
            body: `${lastPrice.name} стало дешевле! Теперь ${lastPrice.price} ₽`,
            icon: '/icons/apple-touch-icon.png',
            tag: 'price-alert',
          })
        })
      }
    }
  }, [lastPrice])
}
