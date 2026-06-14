import { useState, useEffect } from 'react'

export function usePushNotifications() {
  const [permission, setPermission] = useState<'default' | 'granted' | 'denied'>('default')
  const [subscription, setSubscription] = useState<PushSubscription | null>(null)

  useEffect(() => {
    if ('serviceWorker' in navigator && 'PushManager' in window) {
      setPermission(Notification.permission as any)
    }
  }, [])

  const requestPermission = async () => {
    if (!('serviceWorker' in navigator)) return false
    
    const permissionStatus = await Notification.requestPermission()
    setPermission(permissionStatus)
    
    if (permissionStatus === 'granted') {
      await subscribe()
      return true
    }
    return false
  }

  const subscribe = async () => {
    const registration = await navigator.serviceWorker.ready
    const sub = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: urlBase64ToUint8Array(process.env.NEXT_PUBLIC_VAPID_KEY || ''),
    })
    
    // Send to server
    await fetch('/api/push/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(sub),
    })
    
    setSubscription(sub)
  }

  const unsubscribe = async () => {
    if (subscription) {
      await subscription.unsubscribe()
      setSubscription(null)
    }
  }

  return { permission, subscription, requestPermission, unsubscribe }
}

function urlBase64ToUint8Array(base64String: string) {
  const padding = '='.repeat((4 - base64String.length % 4) % 4)
  const base64 = (base64String + padding).replace(/-/g, '+').replace(/_/g, '/')
  const rawData = window.atob(base64)
  return Uint8Array.from([...rawData].map(c => c.charCodeAt(0)))
}
