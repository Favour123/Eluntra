import { Injectable, NestMiddleware, UnauthorizedException } from '@nestjs/common';
import type { NextFunction, Request, Response } from 'express';
import * as jwt from 'jsonwebtoken';
import { getUpstreamRoutes } from '../config/routes.config';

interface JwtAccessPayload {
  sub?: string;
  userId?: string;
  tenantId?: string;
  email?: string;
  role?: string;
  type?: string;
}

@Injectable()
export class JwtAuthMiddleware implements NestMiddleware {
  private readonly jwtSecret =
    process.env.JWT_SECRET || 'eluntra-dev-jwt-secret-change-in-production';
  private readonly requireAuth = process.env.REQUIRE_AUTH === 'true';

  use(req: Request, _res: Response, next: NextFunction): void {
    // Strip spoofed internal identity headers from external callers
    delete req.headers['x-user-id'];
    delete req.headers['x-tenant-id'];
    delete req.headers['x-user-email'];
    delete req.headers['x-user-role'];

    const authHeader = req.headers.authorization;
    const hasBearer =
      typeof authHeader === 'string' && authHeader.toLowerCase().startsWith('bearer ');

    if (hasBearer) {
      const token = authHeader.slice(7).trim();
      try {
        const decoded = jwt.verify(token, this.jwtSecret) as JwtAccessPayload;
        const userId = decoded.sub || decoded.userId;
        if (!userId) {
          throw new UnauthorizedException('Token missing subject claim');
        }

        req.headers['x-user-id'] = userId;
        if (decoded.tenantId) {
          req.headers['x-tenant-id'] = decoded.tenantId;
        }
        if (decoded.email) {
          req.headers['x-user-email'] = decoded.email;
        }
        if (decoded.role) {
          req.headers['x-user-role'] = decoded.role;
        }
        return next();
      } catch {
        throw new UnauthorizedException('Invalid or expired access token');
      }
    }

    if (this.requireAuth && !this.isPublicPath(req.originalUrl || req.url)) {
      throw new UnauthorizedException('Authorization Bearer token is required');
    }

    next();
  }

  private isPublicPath(urlPath: string): boolean {
    const cleanPath = urlPath.split('?')[0];
    if (cleanPath === '/health' || cleanPath === '/') {
      return true;
    }
    const routes = getUpstreamRoutes();
    const matched = routes.find(
      (route) => cleanPath === route.prefix || cleanPath.startsWith(`${route.prefix}/`),
    );
    return Boolean(matched?.allowPublic);
  }
}
