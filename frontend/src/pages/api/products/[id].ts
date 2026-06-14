import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query
  
  // TODO: реальные данные из БД
  const product = {
    id: String(id),
    name: 'Молоко 3.2%',
    prices: [
      { store: 'Пятёрочка', price: 89.9, inStock: true },
      { store: 'Магнит', price: 85.5, inStock: true },
    ],
  }

  res.status(200).json(product)
}
