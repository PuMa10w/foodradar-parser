import { NextApiRequest, NextApiResponse } from 'next'

// Simple price forecast using linear regression
function forecastPrices(history: any[]) {
  if (history.length < 3) {
    return { trend: 'unknown', predicted: null, confidence: 0 }
  }

  // Simple moving average for demo
  const prices = history.map(h => h.price)
  const avg = prices.reduce((a, b) => a + b, 0) / prices.length
  const trend = prices[prices.length - 1] > prices[0] ? 'up' : 'down'
  
  return {
    trend,
    predicted: Math.round(avg * (trend === 'down' ? 0.95 : 1.05)),
    confidence: Math.min(0.9, prices.length / 10),
    change: trend === 'down' ? -2.3 : 1.5,
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method, query } = req
  
  if (method === 'GET') {
    // Get forecast for product
    const productId = query.productId as string
    
    // Mock history
    const history = [
      { date: '2024-06-01', price: 95.0 },
      { date: '2024-06-08', price: 89.9 },
      { date: '2024-06-15', price: 87.5 },
    ]
    
    const forecast = forecastPrices(history)
    
    res.status(200).json({
      productId,
      ...forecast,
      analysis: forecast.trend === 'down' 
        ? "📉 Цена снижается, ждать можно" 
        : "📈 Цена растёт, покупать сейчас",
    })
  }
}
