import { Module } from '@nestjs/common';
import { DatabaseService } from './database/database.service';
import { FilesController } from './files/files.controller';
import { FilesService } from './files/files.service';
import { HealthController } from './health/health.controller';
import { StorageService } from './storage/storage.service';

@Module({
  controllers: [FilesController, HealthController],
  providers: [DatabaseService, StorageService, FilesService],
})
export class AppModule {}
