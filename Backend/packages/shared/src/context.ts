/**
 * Canonical microservice port registry for Eluntra Backend (4000-4008).
 */
export const SERVICE_PORTS = {
  API_GATEWAY: 4000,
  IDENTITY_SERVICE: 4001,
  FILE_SERVICE: 4002,
  JOB_SERVICE: 4003,
  PDF_SERVICE: 4004,
  IMAGE_SERVICE: 4005,
  VIDEO_SERVICE: 4006,
  PRESENTATION_SERVICE: 4007,
  AI_GATEWAY: 4008,
} as const;

export type ServiceName =
  | 'api-gateway'
  | 'identity-service'
  | 'file-service'
  | 'job-service'
  | 'pdf-service'
  | 'image-service'
  | 'video-service'
  | 'presentation-service'
  | 'ai-gateway';

/**
 * RBAC roles across Eluntra workspaces (architecture section 10.2).
 */
export type UserRole = 'OWNER' | 'ADMIN' | 'DESIGNER' | 'MEMBER' | 'VIEWER';

/**
 * Verified identity context attached by API Gateway after JWT/session validation.
 */
export interface AuthContext {
  userId: string;
  email?: string;
  tenantId: string;
  workspaceId?: string;
  role: UserRole;
  correlationId: string;
  sessionId?: string;
}

export interface TenantContext {
  tenantId: string;
  workspaceId?: string;
  plan?: 'FREE' | 'PRO' | 'BUSINESS' | 'ENTERPRISE';
}

/**
 * Trusted internal HTTP headers propagated from api-gateway to downstream services.
 */
export const INTERNAL_HEADERS = {
  USER_ID: 'x-user-id',
  USER_EMAIL: 'x-user-email',
  TENANT_ID: 'x-tenant-id',
  WORKSPACE_ID: 'x-workspace-id',
  USER_ROLE: 'x-user-role',
  CORRELATION_ID: 'x-correlation-id',
  INTERNAL_SECRET: 'x-internal-service-secret',
} as const;

/**
 * Extracts AuthContext from incoming HTTP request headers.
 * Falls back to anonymous/default tenant context for unauthenticated local/demo calls
 * when explicitly permitted by the receiving route.
 */
export function parseAuthContextFromHeaders(
  headers: Record<string, string | string[] | undefined>,
  fallbackTenantId = 'default-tenant',
): AuthContext {
  const getHeader = (name: string): string | undefined => {
    const val = headers[name] ?? headers[name.toLowerCase()];
    return Array.isArray(val) ? val[0] : val;
  };

  const rawRole = (getHeader(INTERNAL_HEADERS.USER_ROLE) ?? 'MEMBER').toUpperCase();
  const validRoles: UserRole[] = ['OWNER', 'ADMIN', 'DESIGNER', 'MEMBER', 'VIEWER'];
  const role: UserRole = validRoles.includes(rawRole as UserRole)
    ? (rawRole as UserRole)
    : 'MEMBER';

  return {
    userId: getHeader(INTERNAL_HEADERS.USER_ID) ?? 'anonymous',
    email: getHeader(INTERNAL_HEADERS.USER_EMAIL),
    tenantId: getHeader(INTERNAL_HEADERS.TENANT_ID) ?? fallbackTenantId,
    workspaceId: getHeader(INTERNAL_HEADERS.WORKSPACE_ID),
    role,
    correlationId: getHeader(INTERNAL_HEADERS.CORRELATION_ID) ?? `req_${Date.now()}`,
  };
}

export type ServiceHealthStatus = 'ok' | 'degraded' | 'error';

export interface DependencyHealth {
  status: ServiceHealthStatus;
  latencyMs?: number;
  details?: string;
}

/**
 * Standard `GET /health` response payload returned by every Eluntra microservice.
 */
export interface HealthCheckPayload {
  status: ServiceHealthStatus;
  service: ServiceName | string;
  version: string;
  timestamp: string;
  uptimeSeconds: number;
  dependencies?: Record<string, DependencyHealth>;
}

export function createHealthPayload(
  service: ServiceName | string,
  dependencies?: Record<string, DependencyHealth>,
  version = '1.0.0',
): HealthCheckPayload {
  let status: ServiceHealthStatus = 'ok';
  if (dependencies) {
    const values = Object.values(dependencies);
    if (values.some((d) => d.status === 'error')) {
      status = 'degraded';
    } else if (values.some((d) => d.status === 'degraded')) {
      status = 'degraded';
    }
  }

  return {
    status,
    service,
    version,
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.floor(process.uptime()),
    ...(dependencies ? { dependencies } : {}),
  };
}
