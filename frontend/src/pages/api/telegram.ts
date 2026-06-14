import { NextApiRequest, NextApiResponse } from 'next'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' })
  }

  const update = req.body

  // Handle messages
  if (update.message) {
    const { chat, text } = update.message
    
    // TODO: Process with scraper
    await sendMessage(chat.id, `🔍 Поиск: ${text}`)
  }

  // Handle callbacks (button presses)
  if (update.callback_query) {
    await sendAlert(update.callback_query.from.id, update.callback_query.data)
  }

  res.status(200).json({ ok: true })
}

async function sendMessage(chatId: number, text: string) {
  const token = process.env.TELEGRAM_BOT_TOKEN
  // TODO: реальная отправка
}

async function sendAlert(userId: number, data: string) {
  // TODO: создание price alert
}
