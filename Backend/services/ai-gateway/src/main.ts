import 'reflect-metadata';
import { Logger, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { loadEnvConfig } from './config/env.config';

async function bootstrap() {
  const logger = new Logger('AiGatewayBootstrap');
  const config = loadEnvConfig();

  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log'],
  });

  app.enableCors({
    origin: process.env.CORS_ORIGIN ? process.env.CORS_ORIGIN.split(',') : true,
    credentials: true,
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidUnknownValues: false,
    }),
  );

  app.enableShutdownHooks();

  await app.listen(config.port, '0.0.0.0');
  logger.log(
    `Eluntra AI Gateway listening on http://0.0.0.0:${config.port} (default model: ${config.defaultGeminiModel})`,
  );
}

bootstrap().catch((error) => {
  console.error('Fatal error starting Eluntra AI Gateway:', error);
  process.exit(1);
});
