import { useEffect, useState } from 'react'
import { Bell, BellOff } from 'lucide-react'
import { useWebSocket } from './WebSocketProvider'

export function PushNotifications() {
  const [permission, setPermission] = useState<NotificationPermission>('default')
  
  useEffect(() => {
    setPermission(Notification.permission)
  }, [])

  const requestPermission = async () => {
    const perm = await Notification.requestPermission()
    setPermission(perm)
    
    if (perm === 'granted') {
      // Register service worker
      const reg = await navigator.serviceWorker.ready
      const subscription = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: process.env.NEXT_PUBLIC_VAPID_KEY,
      })
      
      // Send to backend
      await fetch('/api/notifications/subscribe', {
        method: 'POST',
        body: JSON.stringify({ subscription }),
      })
    }
  }

  const notify = (title: string, body: string) => {
    if (permission === 'granted') {
      new Notification(title, { body, icon: '/icons/apple-touch-icon.png' })
    }
  }

  return (
    <button
      onClick={requestPermission}
      className="fixed bottom-20 right-4 z-50 p-3 bg-primary text-white rounded-full shadow-lg touch-target"
    >
      {permission === 'granted' ? <Bell className="w-5 h-5" /> : <BellOff className="w-5 h-5" />}
    </button>
  )
}
