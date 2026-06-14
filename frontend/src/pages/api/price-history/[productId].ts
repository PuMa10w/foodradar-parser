import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { productId } = req.query
  
  // Mock истории цены
  const history = [
    { date: '2024-06-01', price: 95.0 },
    { date: '2024-06-08', price: 89.9 },
    { date: '2024-06-15', price: 87.5 },
  ]

  res.status(200).json({ productId, history })
}
