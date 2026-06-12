import { Module } from '@nestjs/common'
import { AssistantService } from './assistant.service'
import { AssistantResolver } from './assistant.resolver'

@Module({
  providers: [AssistantService, AssistantResolver],
})
export class AssistantModule {}
