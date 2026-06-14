// API route для поиска товаров
import { NextApiRequest, NextApiResponse } from 'next'

// Mock - заменить на реальный scraper
const mockProducts = [
  { id: 'milk', name: 'Молоко 3.2%', price: 89.9, store: 'Пятёрочка' },
]

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { q } = req.query
  
  if (!q) {
    return res.status(400).json({ error: 'Query required' })
  }

  // TODO: вызвать scraper
  const results = mockProducts.filter(p => 
    p.name.toLowerCase().includes(String(q).toLowerCase())
  )

  res.status(200).json(results)
}
