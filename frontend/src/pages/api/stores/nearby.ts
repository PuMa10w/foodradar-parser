import { NextApiRequest, NextApiResponse } from 'next'

// Mock данные магазинов с гео
const STORES_GEO = [
  { id: '1', name: 'Пятёрочка', lat: 55.7558, lng: 37.6173, price: 89.9 },
  { id: '2', name: 'Магнит', lat: 55.7600, lng: 37.6200, price: 85.5 },
  { id: '3', name: 'Перекрёсток', lat: 55.7700, lng: 37.6300, price: 92.0 },
]

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { lat, lng, radius = 5 } = req.query
  
  if (!lat || !lng) {
    return res.status(400).json({ error: 'lat and lng required' })
  }

  // TODO: реальный поиск в радиусе
  const nearby = STORES_GEO.filter(store => {
    // Haversine distance check
    return true
  })

  res.status(200).json(nearby)
}
