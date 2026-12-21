import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Pool, PoolClient, QueryResult, QueryResultRow } from 'pg';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private pool: Pool | null = null;
  private connected = false;

  async onModuleInit(): Promise<void> {
    const connectionString = process.env.PRESENTATION_DATABASE_URL || process.env.DATABASE_URL;
    if (!connectionString) {
      this.logger.warn(
        'DATABASE_URL not configured — running presentation-service with in-memory fallback store',
      );
      return;
    }

    const useSsl =
      connectionString.includes('sslmode=require') ||
      connectionString.includes('neon.tech') ||
      process.env.DB_SSL === 'true';

    this.pool = new Pool({
      connectionString,
      ssl: useSsl ? { rejectUnauthorized: false } : undefined,
      max: Number(process.env.DB_POOL_MAX || 10),
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 10_000,
    });

    this.pool.on('error', (err) => {
      this.logger.error(`Unexpected Postgres pool error: ${err.message}`);
    });

    try {
      await this.pool.query('SELECT 1');
      this.connected = true;
      this.logger.log('Connected to Neon/PostgreSQL (presentation_db)');
      if (process.env.AUTO_MIGRATE !== 'false') {
        await this.runMigrations();
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.warn(`Database connection unavailable (${message}) — falling back to in-memory store`);
      this.connected = false;
    }
  }

  async onModuleDestroy(): Promise<void> {
    if (this.pool) {
      await this.pool.end();
    }
  }

  isConnected(): boolean {
    return this.connected && this.pool !== null;
  }

  async query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params?: unknown[],
  ): Promise<QueryResult<T>> {
    if (!this.pool || !this.connected) {
      throw new Error('Database pool is not connected');
    }
    return this.pool.query<T>(text, params);
  }

  async withTransaction<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
    if (!this.pool || !this.connected) {
      throw new Error('Database pool is not connected');
    }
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

  async ping(): Promise<{ connected: boolean; latencyMs?: number }> {
    if (!this.pool || !this.connected) {
      return { connected: false };
    }
    const start = Date.now();
    try {
      await this.pool.query('SELECT 1');
      return { connected: true, latencyMs: Date.now() - start };
    } catch {
      this.connected = false;
      return { connected: false };
    }
  }

  private async runMigrations(): Promise<void> {
    const migrationPath = path.resolve(process.cwd(), 'migrations', '001_init.sql');
    if (!fs.existsSync(migrationPath)) {
      return;
    }
    const sql = fs.readFileSync(migrationPath, 'utf8');
    await this.pool!.query(sql);
    this.logger.log('Applied migrations/001_init.sql for presentation_db');
  }
}
