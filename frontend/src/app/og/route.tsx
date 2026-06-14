import { ImageResponse } from '@vercel/og'
import { NextRequest } from 'next/server'

export const config = {
  runtime: 'edge',
}

export default function handler(req: NextRequest) {
  const searchParams = req.nextUrl.searchParams
  const title = searchParams.get('title') || 'FoodRadar Moscow'

  return new ImageResponse(
    (
      <div
        style={{
          fontSize: 60,
          color: 'white',
          background: 'linear-gradient(135deg, #0F172A 0%, #3B82F6 100%)',
          width: '100%',
          height: '100%',
          padding: '80px 120px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <div style={{ fontSize: 80, fontWeight: 'bold' }}>FoodRadar</div>
        <div style={{ fontSize: 40, marginTop: 20 }}>{title}</div>
        <div style={{ fontSize: 30, marginTop: 40, opacity: 0.8 }}>
          Сравнение цен в 20 магазинах Москвы
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  )
}
