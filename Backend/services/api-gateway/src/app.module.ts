import { MiddlewareConsumer, Module, NestModule, RequestMethod } from '@nestjs/common';
import { HealthController } from './health/health.controller';
import { CorrelationIdMiddleware } from './middleware/correlation-id.middleware';
import { JwtAuthMiddleware } from './middleware/jwt-auth.middleware';
import { ProxyMiddleware } from './proxy/proxy.middleware';
import { ProxyService } from './proxy/proxy.service';

@Module({
  controllers: [HealthController],
  providers: [ProxyService, CorrelationIdMiddleware, JwtAuthMiddleware, ProxyMiddleware],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer): void {
    consumer
      .apply(CorrelationIdMiddleware)
      .forRoutes({ path: '*', method: RequestMethod.ALL });

    consumer
      .apply(JwtAuthMiddleware, ProxyMiddleware)
      .forRoutes({ path: 'api/v1/(.*)', method: RequestMethod.ALL });
  }
}
