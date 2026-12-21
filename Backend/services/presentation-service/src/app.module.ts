import { Module } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { RabbitMqService } from './messaging/rabbitmq.service';
import { HealthController } from './health/health.controller';
import { PresentationController } from './presentations/presentation.controller';
import { TemplateController } from './presentations/template.controller';
import { PresentationService } from './presentations/presentation.service';
import { PresentationWorker } from './presentations/presentation.worker';

@Module({
  controllers: [HealthController, PresentationController, TemplateController],
  providers: [DatabaseService, RabbitMqService, PresentationWorker, PresentationService],
})
export class AppModule {}
