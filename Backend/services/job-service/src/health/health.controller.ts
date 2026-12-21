import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RabbitMqService } from '../messaging/rabbitmq.service';

@Controller()
export class HealthController {
  constructor(
    private readonly db: DatabaseService,
    private readonly rabbitMq: RabbitMqService,
  ) {}

  @Get('health')
  async getHealth() {
    const dbConnected = await this.db.isHealthy();
    const mqConnected = this.rabbitMq.isConnected();

    return {
      status: dbConnected ? 'ok' : 'degraded',
      service: 'job-service',
      version: '1.0.0',
      port: Number(process.env.PORT || 4003),
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      dependencies: {
        postgres: dbConnected ? 'up' : 'down',
        rabbitmq: mqConnected ? 'up' : 'fallback',
      },
    };
  }
}
