import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { StorageService } from '../storage/storage.service';

@Controller()
export class HealthController {
  constructor(
    private readonly db: DatabaseService,
    private readonly storage: StorageService,
  ) {}

  @Get('health')
  async getHealth() {
    const dbConnected = await this.db.isHealthy();
    return {
      status: dbConnected ? 'ok' : 'degraded',
      service: 'file-service',
      version: '1.0.0',
      port: Number(process.env.PORT || 4002),
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      dependencies: {
        postgres: dbConnected ? 'up' : 'down',
        storage: this.storage.mode,
      },
    };
  }
}
