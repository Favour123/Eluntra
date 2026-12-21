import { Module } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { HealthController } from './health/health.controller';
import { JobsController } from './jobs/jobs.controller';
import { JobsService } from './jobs/jobs.service';
import { RabbitMqService } from './messaging/rabbitmq.service';

@Module({
  controllers: [JobsController, HealthController],
  providers: [DatabaseService, RabbitMqService, JobsService],
})
export class AppModule {}
