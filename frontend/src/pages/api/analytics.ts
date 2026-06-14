import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'POST') {
    const { event, data } = req.body
    // TODO: Save to analytics service
    console.log('Analytics:', { event, data })
    res.status(200).json({ status: 'ok' })
  } else {
    res.status(200).json({ events: [] })
  }
}
