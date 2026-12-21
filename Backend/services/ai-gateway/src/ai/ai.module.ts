import { Module } from '@nestjs/common';
import { AiController } from './ai.controller';
import { AiService } from './ai.service';
import { ToolDispatcherService } from './tools/tool-dispatcher.service';

@Module({
  controllers: [AiController],
  providers: [AiService, ToolDispatcherService],
  exports: [AiService],
})
export class AiModule {}
