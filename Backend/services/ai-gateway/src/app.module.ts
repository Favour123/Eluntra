import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { HealthController } from './health/health.controller';
import { AiModule } from './ai/ai.module';

@Module({
  imports: [DatabaseModule, AiModule],
  controllers: [HealthController],
})
export class AppModule {}
