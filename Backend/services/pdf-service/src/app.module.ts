import { Module } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { RabbitMqService } from './messaging/rabbitmq.service';
import { HealthController } from './health/health.controller';
import { PdfController } from './pdf/pdf.controller';
import { PdfService } from './pdf/pdf.service';
import { PdfWorker } from './pdf/pdf.worker';

@Module({
  controllers: [HealthController, PdfController],
  providers: [DatabaseService, RabbitMqService, PdfWorker, PdfService],
})
export class AppModule {}
