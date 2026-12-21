import { Module } from '@nestjs/common';
import { AuthController } from './auth/auth.controller';
import { AuthService } from './auth/auth.service';
import { DatabaseService } from './database/database.service';
import { HealthController } from './health/health.controller';

@Module({
  controllers: [AuthController, HealthController],
  providers: [DatabaseService, AuthService],
})
export class AppModule {}
