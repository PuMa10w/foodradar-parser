export function usePushNotifications() {
  const requestPermission = async () => {
    if (!('serviceWorker' in navigator)) return false
    
    const permission = await Notification.requestPermission()
    return permission === 'granted'
  }

  const subscribe = async (userId: string) => {
    if (!await requestPermission()) return

    const registration = await navigator.serviceWorker.ready
    const subscription = await registration.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: process.env.NEXT_PUBLIC_VAPID_KEY,
    })

    // Отправить на сервер
    await fetch('/api/notifications/subscribe', {
      method: 'POST',
      body: JSON.stringify({ userId, subscription }),
    })
  }

  return { subscribe }
}
