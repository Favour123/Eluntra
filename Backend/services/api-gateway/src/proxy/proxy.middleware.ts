import { Injectable, NestMiddleware } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import { ProxyService } from './proxy.service';

@Injectable()
export class ProxyMiddleware implements NestMiddleware {
  constructor(private readonly proxyService: ProxyService) {}

  use(req: Request, res: Response, next: NextFunction): void {
    const urlPath = req.originalUrl || req.url;
    const route = this.proxyService.matchRoute(urlPath);
    if (!route) {
      return next();
    }
    this.proxyService.forward(req, res, route);
  }
}
