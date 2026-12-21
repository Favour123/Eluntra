import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import * as amqp from 'amqplib';
import { randomUUID } from 'crypto';

export interface EventEnvelope<T = Record<string, unknown>> {
  id: string;
  type: string;
  version: number;
  occurredAt: string;
  producer: string;
  correlationId?: string;
  causationId?: string;
  tenantId?: string;
  payload: T;
}

export type JobEventHandler = (envelope: EventEnvelope<Record<string, unknown>>) => Promise<void>;

@Injectable()
export class RabbitMqService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RabbitMqService.name);
  private readonly rabbitUrl =
    process.env.RABBITMQ_URL || 'amqp://eluntra:eluntra@rabbitmq:5672';
  private readonly exchange = process.env.RABBITMQ_EXCHANGE || 'eluntra.events';
  private readonly dlxExchange = 'eluntra.events.dlx';
  private readonly queueName = 'job-service.updates';

  private connection: amqp.ChannelModel | null = null;
  private channel: amqp.Channel | null = null;
  private reconnectTimer: NodeJS.Timeout | null = null;
  private shuttingDown = false;
  private eventHandler: JobEventHandler | null = null;

  registerJobUpdateHandler(handler: JobEventHandler): void {
    this.eventHandler = handler;
  }

  async onModuleInit(): Promise<void> {
    await this.connectWithFallback();
  }

  async onModuleDestroy(): Promise<void> {
    this.shuttingDown = true;
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }
    try {
      await this.channel?.close();
      await this.connection?.close();
    } catch {
      // ignore close errors on shutdown
    }
  }

  isConnected(): boolean {
    return this.channel !== null;
  }

  async publishEvent<T extends Record<string, unknown>>(
    eventType: string,
    payload: T,
    meta?: { tenantId?: string; correlationId?: string; causationId?: string },
  ): Promise<boolean> {
    const envelope: EventEnvelope<T> = {
      id: randomUUID(),
      type: eventType,
      version: 1,
      occurredAt: new Date().toISOString(),
      producer: 'job-service',
      correlationId: meta?.correlationId || randomUUID(),
      causationId: meta?.causationId,
      tenantId: meta?.tenantId,
      payload,
    };

    if (!this.channel) {
      this.logger.warn(
        `RabbitMQ unavailable; skipped publishing ${eventType} (fallback mode active)`,
      );
      return false;
    }

    try {
      const buffer = Buffer.from(JSON.stringify(envelope), 'utf-8');
      this.channel.publish(this.exchange, eventType, buffer, {
        persistent: true,
        contentType: 'application/json',
        messageId: envelope.id,
        correlationId: envelope.correlationId,
        timestamp: Date.now(),
      });
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.warn(`Failed to publish ${eventType} to RabbitMQ: ${message}`);
      return false;
    }
  }

  private async connectWithFallback(): Promise<void> {
    if (this.shuttingDown) return;

    try {
      const conn = await amqp.connect(this.rabbitUrl);
      const ch = await conn.createChannel();

      await ch.assertExchange(this.dlxExchange, 'topic', { durable: true });
      await ch.assertExchange(this.exchange, 'topic', { durable: true });

      await ch.assertQueue(this.queueName, {
        durable: true,
        arguments: { 'x-dead-letter-exchange': this.dlxExchange },
      });

      const bindings = ['job.progress', 'job.progress.updated', 'job.completed', 'job.failed'];
      for (const routingKey of bindings) {
        await ch.bindQueue(this.queueName, this.exchange, routingKey);
      }

      await ch.prefetch(10);
      await ch.consume(this.queueName, async (msg) => {
        if (!msg) return;
        try {
          const parsed = JSON.parse(msg.content.toString('utf-8')) as EventEnvelope<
            Record<string, unknown>
          >;
          if (!parsed.type && msg.fields.routingKey) {
            parsed.type = msg.fields.routingKey;
          }
          if (this.eventHandler) {
            await this.eventHandler(parsed);
          }
          ch.ack(msg);
        } catch (err) {
          const message = err instanceof Error ? err.message : String(err);
          this.logger.error(`Error processing job update message: ${message}`);
          ch.nack(msg, false, false);
        }
      });

      conn.on('close', () => {
        this.channel = null;
        this.connection = null;
        if (!this.shuttingDown) {
          this.logger.warn('RabbitMQ connection closed; scheduling reconnect');
          this.scheduleReconnect();
        }
      });

      conn.on('error', (err) => {
        this.logger.warn(`RabbitMQ connection error: ${err.message}`);
      });

      this.connection = conn;
      this.channel = ch;
      this.logger.log(`Connected to RabbitMQ exchange "${this.exchange}"`);
    } catch (err) {
      const message = err instanceof Error ? err.message : String(err);
      this.logger.warn(
        `RabbitMQ unreachable at startup (${message}); running in graceful fallback mode and retrying in 10s`,
      );
      this.scheduleReconnect();
    }
  }

  private scheduleReconnect(): void {
    if (this.shuttingDown || this.reconnectTimer) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      void this.connectWithFallback();
    }, 10_000);
  }
}
