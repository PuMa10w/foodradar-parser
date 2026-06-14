import { Module } from '@nestjs/common'
import { GraphQLModule } from '@nestjs/graphql'
import { AuthService } from './auth/auth.service'
import { AuthModule } from './auth/auth.module'
import { PriceHistoryModule } from './price-history/price-history.module'
import { WebSocketModule } from './websocket/websocket.module'
import { AlertsModule } from './alerts/alerts.module'
import { StoresModule } from './stores/stores.module'

@Module({
  imports: [
    GraphQLModule.forRoot({
      autoSchemaFile: true,
      playground: true,
    }),
    AuthModule,
    PriceHistoryModule,
    WebSocketModule,
    AlertsModule,
    StoresModule,
  ],
})
export class AppModule {}
