import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class AuthService {
  constructor(private jwt: JwtService) {}

  async validateUser(email: string, pass: string): Promise<any> {
    // TODO: реальная валидация из БД
    return null
  }

  async login(user: any) {
    const payload = { email: user.email, sub: user.id }
    return {
      access_token: this.jwt.sign(payload),
    }
  }

  async register(email: string, password: string) {
    // TODO: хеширование пароля
    return { email, id: 'uuid' }
  }
}
