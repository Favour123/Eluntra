import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import * as fs from 'fs';
import * as path from 'path';
import { Pool, PoolClient, QueryResult, QueryResultRow } from 'pg';

function shouldEnableSsl(connectionString: string): boolean {
  if (process.env.DB_SSL === 'true') return true;
  if (process.env.DB_SSL === 'false') return false;
  return (
    connectionString.includes('neon.tech') ||
    connectionString.includes('sslmode=require') ||
    connectionString.includes('sslmode=verify')
  );
}

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private readonly pool: Pool;

  constructor() {
    const connectionString =
      process.env.IDENTITY_DATABASE_URL ||
      process.env.DATABASE_URL ||
      'postgresql://eluntra:eluntra@localhost:5432/identity_db';

    const useSsl = shouldEnableSsl(connectionString);
    this.pool = new Pool({
      connectionString,
      max: Number(process.env.DB_POOL_MAX || 10),
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
    });

    this.pool.on('error', (err) => {
      this.logger.error(`Unexpected PostgreSQL pool error: ${err.message}`);
    });
  }

  async onModuleInit(): Promise<void> {
    if (process.env.AUTO_MIGRATE === 'false') {
      return;
    }
    try {
      await this.runMigrations();
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.warn(`Deferred migration on startup (DB unreachable): ${message}`);
    }
  }

  async onModuleDestroy(): Promise<void> {
    await this.pool.end();
  }

  async query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params?: unknown[],
  ): Promise<QueryResult<T>> {
    return this.pool.query<T>(text, params);
  }

  async withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
    const client = await this.pool.connect();
    try {
      await client.query('BEGIN');
      const result = await fn(client);
      await client.query('COMMIT');
      return result;
    } catch (err) {
      await client.query('ROLLBACK');
      throw err;
    } finally {
      client.release();
    }
  }

  async isHealthy(): Promise<boolean> {
    try {
      await this.pool.query('SELECT 1');
      return true;
    } catch {
      return false;
    }
  }

  private async runMigrations(): Promise<void> {
    const migrationPath = path.resolve(process.cwd(), 'migrations', '001_init.sql');
    if (!fs.existsSync(migrationPath)) {
      return;
    }
    const sql = fs.readFileSync(migrationPath, 'utf-8');
    await this.pool.query(sql);
    this.logger.log('Applied identity_db migration 001_init.sql');
  }
}
