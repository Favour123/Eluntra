import { Controller, Get } from '@nestjs/common';
import { ProxyService } from '../proxy/proxy.service';

@Controller()
export class HealthController {
  constructor(private readonly proxyService: ProxyService) {}

  @Get('health')
  getHealth() {
    return {
      status: 'ok',
      service: 'api-gateway',
      version: '1.0.0',
      port: Number(process.env.PORT || 4000),
      uptimeSeconds: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      upstreams: this.proxyService.getConfiguredUpstreams(),
    };
  }
}
