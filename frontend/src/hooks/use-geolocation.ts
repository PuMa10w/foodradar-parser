import { useState, useEffect } from 'react'

export function useGeolocation() {
  const [position, setPosition] = useState<GeolocationPosition | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  const requestLocation = () => {
    setLoading(true)
    navigator.geolocation.getCurrentPosition(
      pos => {
        setPosition(pos)
        setLoading(false)
        localStorage.setItem('location', JSON.stringify({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        }))
      },
      err => {
        setError(err.message)
        setLoading(false)
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  useEffect(() => {
    const saved = localStorage.getItem('location')
    if (saved) {
      const { lat, lng } = JSON.parse(saved)
      setPosition({
        coords: { latitude: lat, longitude: lng, accuracy: 0 },
        timestamp: Date.now(),
      } as GeolocationPosition)
    }
  }, [])

  return { position, error, loading, requestLocation }
}

// Расчёт расстояния между координатами (формула Haversine)
export function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371 // земной радиус в км
  const dLat = (lat2 - lat1) * Math.PI / 180
  const dLon = (lon2 - lon1) * Math.PI / 180
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
  return R * c
}
