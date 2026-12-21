import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { loadEnvConfig } from '../config/env.config';

@Controller('health')
export class HealthController {
  private readonly startedAt = Date.now();

  constructor(private readonly db: DatabaseService) {}

  @Get()
  async getHealth() {
    const config = loadEnvConfig();
    const dbHealth = await this.db.checkHealth();

    return {
      status: 'ok',
      service: 'ai-gateway',
      version: '1.0.0',
      port: config.port,
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.floor((Date.now() - this.startedAt) / 1000),
      dependencies: {
        database: {
          status: dbHealth.connected ? 'connected' : 'fallback_memory',
          latencyMs: dbHealth.latencyMs,
        },
        aiProvider: {
          provider: 'google-gemini',
          api: 'interactions',
          defaultModel: config.defaultGeminiModel,
          configured: Boolean(config.geminiApiKey),
        },
      },
    };
  }
}
