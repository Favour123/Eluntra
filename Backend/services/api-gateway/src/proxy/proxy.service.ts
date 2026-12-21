import { Injectable, Logger } from '@nestjs/common';
import type { Request, Response } from 'express';
import * as http from 'http';
import * as https from 'https';
import { URL } from 'url';
import { getUpstreamRoutes, UpstreamRoute } from '../config/routes.config';

@Injectable()
export class ProxyService {
  private readonly logger = new Logger(ProxyService.name);
  private readonly routes: UpstreamRoute[] = getUpstreamRoutes();

  matchRoute(urlPath: string): UpstreamRoute | undefined {
    const cleanPath = urlPath.split('?')[0];
    return this.routes.find(
      (route) => cleanPath === route.prefix || cleanPath.startsWith(`${route.prefix}/`),
    );
  }

  getConfiguredUpstreams(): Record<string, string> {
    const map: Record<string, string> = {};
    for (const route of this.routes) {
      map[route.prefix] = route.targetUrl;
    }
    return map;
  }

  forward(req: Request, res: Response, route: UpstreamRoute): void {
    const originalUrl = req.originalUrl || req.url;
    const [rawPath, rawQuery] = originalUrl.split('?');
    const remainder = rawPath.slice(route.prefix.length);
    const rewrittenPath = `${route.rewritePrefix}${remainder}${rawQuery ? `?${rawQuery}` : ''}`;

    const target = new URL(rewrittenPath, route.targetUrl);
    const isHttps = target.protocol === 'https:';
    const client = isHttps ? https : http;

    const forwardedHeaders: http.OutgoingHttpHeaders = {
      ...req.headers,
      host: target.host,
      'x-forwarded-host': req.headers.host || '',
      'x-forwarded-proto': req.protocol || 'http',
      'x-forwarded-for':
        (req.headers['x-forwarded-for'] as string | undefined) || req.socket.remoteAddress || '',
    };

    const proxyReq = client.request(
      {
        protocol: target.protocol,
        hostname: target.hostname,
        port: target.port || (isHttps ? 443 : 80),
        path: `${target.pathname}${target.search}`,
        method: req.method,
        headers: forwardedHeaders,
        timeout: 120_000,
      },
      (proxyRes) => {
        const statusCode = proxyRes.statusCode || 502;
        const headers = { ...proxyRes.headers };
        // Ensure correlation ID stays visible to the client
        if (req.headers['x-correlation-id']) {
          headers['x-correlation-id'] = req.headers['x-correlation-id'] as string;
        }

        res.writeHead(statusCode, headers);
        // Support SSE / streaming responses without buffering
        if (
          typeof headers['content-type'] === 'string' &&
          headers['content-type'].includes('text/event-stream')
        ) {
          res.flushHeaders();
        }
        proxyRes.pipe(res);
      },
    );

    proxyReq.on('timeout', () => {
      proxyReq.destroy();
      if (!res.headersSent) {
        res.status(504).json({
          statusCode: 504,
          error: 'Gateway Timeout',
          message: `Upstream ${route.serviceName} timed out`,
          service: route.serviceName,
        });
      }
    });

    proxyReq.on('error', (err) => {
      this.logger.warn(
        `Proxy error forwarding ${req.method} ${originalUrl} -> ${target.href}: ${err.message}`,
      );
      if (!res.headersSent) {
        res.status(502).json({
          statusCode: 502,
          error: 'Bad Gateway',
          message: `Upstream service ${route.serviceName} is unreachable`,
          service: route.serviceName,
        });
      } else {
        res.end();
      }
    });

    req.on('aborted', () => {
      proxyReq.destroy();
    });

    req.pipe(proxyReq);
  }
}
