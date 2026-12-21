import { Module } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { RabbitMqService } from './messaging/rabbitmq.service';
import { HealthController } from './health/health.controller';
import { ImageController } from './images/image.controller';
import { ImageService } from './images/image.service';
import { ImageWorker } from './images/image.worker';

@Module({
  controllers: [HealthController, ImageController],
  providers: [DatabaseService, RabbitMqService, ImageWorker, ImageService],
})
export class AppModule {}
