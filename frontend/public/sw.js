// public/sw.js
const CACHE_NAME = 'foodradar-v1'
const urlsToCache = [
  '/',
  '/manifest.json',
  '/icons/apple-touch-icon.png',
  '/offline.html',
]

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  )
})

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => {
        // Cache first, then network
        return response || fetch(event.request)
      })
      .catch(() => {
        // Offline fallback
        if (event.request.destination === 'document') {
          return caches.match('/offline.html')
        }
      })
  )
})

// Push notifications
self.addEventListener('push', event => {
  const data = event.data?.json() || {}
  self.registration.showNotification(data.title || 'FoodRadar', {
    body: data.body,
    icon: '/icons/icon-192.png',
    badge: '/icons/badge.png',
  })
})
