import { Resolver, Query, Mutation, Args } from '@nestjs/graphql'
import { AssistantService } from './assistant.service'

@Resolver()
export class AssistantResolver {
  constructor(private readonly assistantService: AssistantService) {}

  @Mutation(() => String)
  async askAssistant(@Args('query') query: string) {
    return this.assistantService.processQuery(query)
  }
}
