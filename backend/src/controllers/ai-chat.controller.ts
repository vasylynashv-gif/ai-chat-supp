import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { AiChatService } from '../services/ai-chat.service';
import { AiChatDto } from '../dto/ai-chat.dto';

@ApiTags('AI Chat')
@Controller('ai-chat')
export class AiChatController {
  constructor(private readonly aiChatService: AiChatService) {}

  @Post()
  @ApiOperation({ summary: 'Chat with AI assistant' })
  async chat(@Body() body: { message: string; sessionData?: any }): Promise<any> {
    const result = await this.aiChatService.chat(body.message, body.sessionData);
    return result;
  }
}