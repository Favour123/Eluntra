import { Injectable, Logger, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import * as amqp from 'amqplib';
import { randomUUID as uuidv4 } from 'crypto';

export interface EventEnvelope<T = Record<string, unknown>> {
  id: string;
  type: string;
  version: number;
  occurredAt: string;
  producer: string;
  correlationId: string;
  causationId?: string;
  tenantId: string;
  payload: T;
}

export type EventHandler = (event: EventEnvelope) => Promise<void>;

@Injectable()
export class RabbitMqService implements OnModuleInit, OnModuleDestroy {
  private readonly logger = new Logger(RabbitMqService.name);
  private readonly exchange = process.env.RABBITMQ_EXCHANGE || 'eluntra.events';
  private readonly queueName =
    process.env.PRESENTATION_QUEUE_NAME || 'presentation.processing.queue';
  private connection: Awaited<ReturnType<typeof amqp.connect>> | null = null;
  private channel: amqp.Channel | null = null;
  private connected = false;
  private reconnectTimer: NodeJS.Timeout | null = null;
  private handlers: Array<{ routingKey: string; handler: EventHandler }> = [];

  async onModuleInit(): Promise<void> {
    await this.connect();
  }

  async onModuleDestroy(): Promise<void> {
    if (this.reconnectTimer) {
      clearTimeout(this.reconnectTimer);
    }
    try {
      await this.channel?.close();
      await this.connection?.close();
    } catch {
      // ignore shutdown errors
    }
  }

  isConnected(): boolean {
    return this.connected && this.channel !== null;
  }

  async subscribe(routingKey: string, handler: EventHandler): Promise<void> {
    this.handlers.push({ routingKey, handler });
    if (this.channel && this.connected) {
      await this.bindConsumer(routingKey, handler);
    }
  }

  async publish<T extends Record<string, unknown>>(
    routingKey: string,
    payload: T,
    options?: { tenantId?: string; correlationId?: string; causationId?: string },
  ): Promise<EventEnvelope<T>> {
    const envelope: EventEnvelope<T> = {
      id: uuidv4(),
      type: routingKey,
      version: 1,
      occurredAt: new Date().toISOString(),
      producer: 'presentation-service',
      correlationId: options?.correlationId || uuidv4(),
      causationId: options?.causationId,
      tenantId: options?.tenantId || 'default',
      payload,
    };

    if (!this.channel || !this.connected) {
      this.logger.debug(`RabbitMQ offline — skipped publish for ${routingKey}`);
      return envelope;
    }

    try {
      this.channel.publish(
        this.exchange,
        routingKey,
        Buffer.from(JSON.stringify(envelope)),
        {
          contentType: 'application/json',
          persistent: true,
          messageId: envelope.id,
          correlationId: envelope.correlationId,
          timestamp: Date.now(),
        },
      );
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.warn(`Failed to publish ${routingKey}: ${msg}`);
    }

    return envelope;
  }

  private async connect(): Promise<void> {
    const url = process.env.RABBITMQ_URL;
    if (!url) {
      this.logger.warn('RABBITMQ_URL not configured — running presentation-service without broker');
      return;
    }

    try {
      this.connection = await amqp.connect(url);
      this.channel = await this.connection.createChannel();
      await this.channel.assertExchange(this.exchange, 'topic', { durable: true });
      await this.channel.assertQueue(this.queueName, { durable: true });
      await this.channel.prefetch(4);
      this.connected = true;
      this.logger.log(`Connected to RabbitMQ exchange=${this.exchange} queue=${this.queueName}`);

      for (const { routingKey, handler } of this.handlers) {
        await this.bindConsumer(routingKey, handler);
      }

      this.connection.on('close', () => {
        this.connected = false;
        this.scheduleReconnect();
      });
      this.connection.on('error', (err) => {
        this.logger.warn(`RabbitMQ connection error: ${err.message}`);
        this.connected = false;
      });
    } catch (err) {
      const msg = err instanceof Error ? err.message : String(err);
      this.logger.warn(`RabbitMQ unavailable (${msg}) — will retry in 10s`);
      this.connected = false;
      this.scheduleReconnect();
    }
  }

  private async bindConsumer(routingKey: string, handler: EventHandler): Promise<void> {
    if (!this.channel) return;
    await this.channel.bindQueue(this.queueName, this.exchange, routingKey);
    await this.channel.consume(this.queueName, async (msg) => {
      if (!msg) return;
      try {
        const parsed = JSON.parse(msg.content.toString('utf8')) as EventEnvelope;
        if (parsed.type === routingKey || routingKey === '#') {
          await handler(parsed);
        }
        this.channel?.ack(msg);
      } catch (err) {
        const errorMsg = err instanceof Error ? err.message : String(err);
        this.logger.error(`Error handling ${routingKey}: ${errorMsg}`);
        this.channel?.nack(msg, false, false);
      }
    });
  }

  private scheduleReconnect(): void {
    if (this.reconnectTimer) return;
    this.reconnectTimer = setTimeout(() => {
      this.reconnectTimer = null;
      void this.connect();
    }, 10_000);
  }
}
