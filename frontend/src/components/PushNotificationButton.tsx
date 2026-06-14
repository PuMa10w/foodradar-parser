import { Bell } from 'lucide-react'
import { useState } from 'react'
import { usePushNotifications } from '@/hooks/use-push'

export function PushNotificationButton() {
  const [subscribed, setSubscribed] = useState(false)
  const { subscribe } = usePushNotifications()

  const handleClick = async () => {
    const success = await subscribe()
    if (success) setSubscribed(true)
  }

  return (
    <button
      onClick={handleClick}
      className={`p-2 rounded-lg transition flex items-center gap-2 ${
        subscribed ? 'bg-green-500/20 text-green-500' : 'bg-primary/10 text-primary'
      }`}
      aria-label="Push уведомления"
    >
      <Bell className="w-5 h-5" />
      <span className="text-sm hidden sm:inline">
        {subscribed ? 'Уведомления вкл' : 'Включить уведомления'}
      </span>
    </button>
  )
}

// Hook для поддержки разных браузеров
export function usePushNotifications() {
  const subscribe = async () => {
    // Поддержка iOS Safari
    if (!('serviceWorker' in navigator) || !('PushManager' in window)) {
      alert('Ваш браузер не поддерживает push-уведомления')
      return false
    }

    const registration = await navigator.serviceWorker.ready
    
    // Запрашиваем разрешение
    const permission = await Notification.requestPermission()
    if (permission !== 'granted') return false

    // Подписываемся
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_KEY || ''),
    })

    // Отправляем на сервер
    await fetch('/api/notifications/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ subscription }),
    })

    return true
  }

  return { subscribe }
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  return Uint8Array.from([...rawData].map(c => c.charCodeAt(0)))
}
