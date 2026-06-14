import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const subscription = req.body
    
    // TODO: Save to database
    console.log('Push subscription:', subscription)
    
    // Send welcome notification
    await sendNotification(subscription, {
      title: 'FoodRadar Moscow',
      body: 'Вы подписаны на уведомления о ценах!',
    })
    
    res.status(200).json({ status: 'ok' })
  }
}

async function sendNotification(subscription: any, payload: any) {
  // TODO: Use web-push library
  // webPush.sendNotification(subscription, JSON.stringify(payload))
}
