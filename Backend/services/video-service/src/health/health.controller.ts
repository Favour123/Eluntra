import { Controller, Get } from '@nestjs/common';
import { DatabaseService } from '../database/database.service';
import { RabbitMqService } from '../messaging/rabbitmq.service';
import { VideoWorker } from '../videos/video.worker';

@Controller('health')
export class HealthController {
  constructor(
    private readonly db: DatabaseService,
    private readonly rabbit: RabbitMqService,
    private readonly worker: VideoWorker,
  ) {}

  @Get()
  async check() {
    const [dbStatus, ffmpegAvailable] = await Promise.all([
      this.db.ping(),
      this.worker.checkFfmpegAvailable(),
    ]);
    return {
      status: 'ok',
      service: 'video-service',
      version: '1.0.0',
      port: Number(process.env.PORT || 4006),
      timestamp: new Date().toISOString(),
      uptimeSeconds: Math.round(process.uptime()),
      dependencies: {
        database: dbStatus.connected ? 'connected' : 'fallback',
        databaseLatencyMs: dbStatus.latencyMs ?? null,
        rabbitmq: this.rabbit.isConnected() ? 'connected' : 'disconnected',
        ffmpeg: ffmpegAvailable ? 'available' : 'unavailable',
      },
    };
  }
}
