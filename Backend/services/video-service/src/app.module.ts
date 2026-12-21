import { Module } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { RabbitMqService } from './messaging/rabbitmq.service';
import { HealthController } from './health/health.controller';
import { VideoController } from './videos/video.controller';
import { VideoService } from './videos/video.service';
import { VideoWorker } from './videos/video.worker';

@Module({
  controllers: [HealthController, VideoController],
  providers: [DatabaseService, RabbitMqService, VideoWorker, VideoService],
})
export class AppModule {}
