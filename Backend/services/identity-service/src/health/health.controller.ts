import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';

@Controller()
export class HealthController {
  constructor(private readonly db: DatabaseService) {}

  @Get('health')
  async getHealth() {
    const dbConnected = await this.db.isHealthy();
    return {
      status: dbConnected ? 'ok' : 'degraded',
      service: 'identity-service',
      version: '1.0.0',
      port: Number(process.env.PORT || 4001),
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      dependencies: {
        postgres: dbConnected ? 'up' : 'down',
      },
    };
  }
}
