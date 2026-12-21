import { Pool, PoolConfig } from 'pg';

export interface NeonPoolOptions {
  connectionString?: string;
  max?: number;
  idleTimeoutMillis?: number;
  connectionTimeoutMillis?: number;
  applicationName?: string;
  /**
   * Explicitly override SSL behavior. By default, SSL is enabled automatically
   * for Neon URLs (`*.neon.tech`), URLs containing `sslmode=require`, or when
   * `PGSSLMODE=require` / `NODE_ENV=production`.
   */
  ssl?: boolean | { rejectUnauthorized: boolean };
}

/**
 * Determines whether a PostgreSQL connection string should use TLS/SSL.
 * Compatible with Neon pooled URLs on Vercel (`...-pooler.<region>.aws.neon.tech/...?sslmode=require`)
 * as well as local Docker Postgres without SSL.
 */
export function shouldUseNeonSsl(connectionString?: string): boolean {
  if (!connectionString) {
    return process.env.PGSSLMODE === 'require';
  }
  const lower = connectionString.toLowerCase();
  if (lower.includes('sslmode=disable')) {
    return false;
  }
  return (
    lower.includes('neon.tech') ||
    lower.includes('sslmode=require') ||
    lower.includes('sslmode=verify-full') ||
    lower.includes('sslmode=verify-ca') ||
    process.env.PGSSLMODE === 'require'
  );
}

/**
 * Creates a `pg.Pool` pre-configured for Neon PostgreSQL (pooled SSL connections)
 * with safe defaults for containerized NestJS microservices and serverless/Vercel environments.
 */
export function createNeonPool(options: NeonPoolOptions = {}): Pool {
  const connectionString = options.connectionString ?? process.env.DATABASE_URL;
  const useSsl =
    options.ssl !== undefined
      ? options.ssl
      : shouldUseNeonSsl(connectionString)
        ? { rejectUnauthorized: false }
        : false;

  const config: PoolConfig = {
    connectionString,
    max: options.max ?? Number(process.env.DB_POOL_MAX ?? 10),
    idleTimeoutMillis: options.idleTimeoutMillis ?? 30_000,
    connectionTimeoutMillis: options.connectionTimeoutMillis ?? 10_000,
    application_name: options.applicationName ?? process.env.SERVICE_NAME ?? 'eluntra-service',
    ssl: useSsl,
  };

  const pool = new Pool(config);

  pool.on('error', (err) => {
    console.error(`[NeonPool:${config.application_name}] Unexpected idle client error:`, err.message);
  });

  return pool;
}

export interface DbHealthResult {
  connected: boolean;
  latencyMs: number;
  error?: string;
}

/**
 * Runs a lightweight `SELECT 1` probe against the pool for service `/health` endpoints.
 */
export async function checkDbHealth(pool: Pool): Promise<DbHealthResult> {
  const startedAt = Date.now();
  try {
    await pool.query('SELECT 1');
    return {
      connected: true,
      latencyMs: Date.now() - startedAt,
    };
  } catch (err) {
    return {
      connected: false,
      latencyMs: Date.now() - startedAt,
      error: err instanceof Error ? err.message : String(err),
    };
  }
}

/**
 * Executes a SQL migration script inside a single transaction.
 */
export async function runSqlMigration(pool: Pool, sql: string): Promise<void> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(sql);
    await client.query('COMMIT');
  } catch (err) {
    await client.query('ROLLBACK');
    throw err;
  } finally {
    client.release();
  }
}
