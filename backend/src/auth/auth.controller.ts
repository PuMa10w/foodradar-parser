import { Controller, Post, Body } from '@nestjs/common'

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: any) {}

  @Post('login')
  login(@Body() body: { email: string; password: string }) {
    return this.auth.login(body)
  }

  @Post('register')
  register(@Body() body: { email: string; password: string }) {
    return this.auth.register(body.email, body.password)
  }
}
