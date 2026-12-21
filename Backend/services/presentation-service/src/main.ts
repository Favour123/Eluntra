import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { json, urlencoded } from 'express';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors();
  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ extended: true, limit: '50mb' }));

  const port = Number(process.env.PORT || 4007);
  await app.listen(port, '0.0.0.0');
  Logger.log(`Eluntra Presentation Service listening on http://0.0.0.0:${port}`, 'Bootstrap');
}

void bootstrap();
