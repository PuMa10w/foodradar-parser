// src/security/rate-limit.middleware.ts
import { Injectable, NestMiddleware } from '@nestjs/common'
import { Request, Response, NextFunction } from 'express'

const rateMap = new Map<string, { count: number; reset: number }>()

@Injectable()
export class RateLimitMiddleware implements NestMiddleware {
  use(req: Request, res: Response, next: NextFunction) {
    const ip = req.ip
    const now = Date.now()
    const windowMs = 60000 // 1 минута

    const current = rateMap.get(ip) || { count: 0, reset: now + windowMs }

    if (now > current.reset) {
      current.count = 0
      current.reset = now + windowMs
    }

    current.count++
    rateMap.set(ip, current)

    if (current.count > 100) {
      return res.status(429).json({ error: 'Too many requests' })
    }

    next()
  }
}
