import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RabbitMqService } from '../messaging/rabbitmq.service';

@Controller('health')
export class HealthController {
  constructor(
    private readonly db: DatabaseService,
    private readonly rabbit: RabbitMqService,
  ) {}

  @Get()
  async check() {
    const dbStatus = await this.db.ping();
    return {
      status: 'ok',
      service: 'presentation-service',
      version: '1.0.0',
      port: Number(process.env.PORT || 4007),
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      dependencies: {
        database: dbStatus.connected ? 'connected' : 'fallback',
        databaseLatencyMs: dbStatus.latencyMs ?? null,
        rabbitmq: this.rabbit.isConnected() ? 'connected' : 'disconnected',
      },
    };
  }
}
