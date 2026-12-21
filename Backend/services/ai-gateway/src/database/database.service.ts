import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { Pool, QueryResult, QueryResultRow } from 'pg';
import * as fs from 'fs';
import * as path from 'path';
import { loadEnvConfig } from '../config/env.config';

@Injectable()
export class DatabaseService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(DatabaseService.name);
  private pool: Pool | null = null;
  private connected = false;

  async onModuleInit(): Promise<void> {
    const config = loadEnvConfig();
    if (!config.databaseUrl) {
      this.logger.warn(
        'DATABASE_URL / AI_DATABASE_URL is not configured; running with in-memory fallback persistence.',
      );
      return;
    }

    try {
      this.pool = new Pool({
        connectionString: config.databaseUrl,
        ssl: config.dbSsl ? { rejectUnauthorized: false } : undefined,
        max: Number(process.env.DB_POOL_MAX || 10),
        idleTimeoutMillis: 30_000,
        connectionTimeoutMillis: 10_000,
      });

      this.pool.on('error', (err: Error) => {
        this.logger.error(`Unexpected PostgreSQL pool error: ${err.message}`);
      });

      await this.pool.query('SELECT 1');
      this.connected = true;
      this.logger.log(`Connected to ai_db (Neon SSL: ${config.dbSsl ? 'enabled' : 'disabled'}).`);

      if (config.autoMigrate) {
        await this.runMigrations();
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.warn(`Database connection failed (${message}); falling back to in-memory store.`);
      this.connected = false;
    }
  }

  async onModuleDestroy(): Promise<void> {
    if (this.pool) {
      await this.pool.end().catch(() => undefined);
    }
  }

  isConnected(): boolean {
    return this.connected && this.pool !== null;
  }

  async checkHealth(): Promise<{ connected: boolean; latencyMs?: number }> {
    if (!this.pool) {
      return { connected: false };
    }
    const start = Date.now();
    try {
      await this.pool.query('SELECT 1');
      this.connected = true;
      return { connected: true, latencyMs: Date.now() - start };
    } catch {
      this.connected = false;
      return { connected: false };
    }
  }

  async query<T extends QueryResultRow = QueryResultRow>(
    text: string,
    params: unknown[] = [],
  ): Promise<QueryResult<T> | null> {
    if (!this.pool || !this.connected) {
      return null;
    }
    try {
      return await this.pool.query<T>(text, params);
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      this.logger.error(`Database query error: ${message}`);
      return null;
    }
  }

  private async runMigrations(): Promise<void> {
    if (!this.pool) return;
    const candidatePaths = [
      path.resolve(process.cwd(), 'migrations', '001_init.sql'),
      path.resolve(__dirname, '..', '..', 'migrations', '001_init.sql'),
    ];
    const migrationFile = candidatePaths.find((filePath) => fs.existsSync(filePath));
    if (!migrationFile) {
      this.logger.warn('Migration file migrations/001_init.sql not found; skipping auto-migration.');
      return;
    }

    const sql = fs.readFileSync(migrationFile, 'utf8');
    await this.pool.query(sql);
    this.logger.log(`Applied migration ${path.basename(migrationFile)}.`);
  }
}
