import amqplib, { Channel, ChannelModel, ConsumeMessage, Options } from 'amqplib';
import { ELUNTRA_DLX_EXCHANGE, ELUNTRA_EXCHANGE, EventEnvelope } from './events';

export interface RabbitMQClientOptions {
  url?: string;
  exchange?: string;
  deadLetterExchange?: string;
  serviceName: string;
  maxRetries?: number;
  retryDelayMs?: number;
  prefetch?: number;
}

export interface ConsumeOptions {
  queue: string;
  routingKeys: string[];
  durable?: boolean;
  prefetch?: number;
}

export type EventHandler<TPayload = Record<string, unknown>> = (
  event: EventEnvelope<TPayload>,
  rawMessage: ConsumeMessage,
) => Promise<void> | void;

/**
 * Resilient RabbitMQ publisher/consumer helper built on `amqplib`.
 * Supports automatic reconnect with exponential backoff, topic exchange routing,
 * dead-letter queues, and graceful degradation when RabbitMQ is offline.
 */
export class RabbitMQClient {
  private readonly url: string;
  private readonly exchange: string;
  private readonly deadLetterExchange: string;
  private readonly serviceName: string;
  private readonly maxRetries: number;
  private readonly retryDelayMs: number;
  private readonly prefetch: number;

  private connection: ChannelModel | null = null;
  private channel: Channel | null = null;
  private isClosing = false;
  private connectingPromise: Promise<boolean> | null = null;
  private consumers: Array<{ options: ConsumeOptions; handler: EventHandler<any> }> = [];

  constructor(options: RabbitMQClientOptions) {
    this.url =
      options.url ??
      process.env.RABBITMQ_URL ??
      process.env.MESSAGE_BROKER_URL ??
      'amqp://eluntra:eluntra@localhost:5672';
    this.exchange = options.exchange ?? ELUNTRA_EXCHANGE;
    this.deadLetterExchange = options.deadLetterExchange ?? ELUNTRA_DLX_EXCHANGE;
    this.serviceName = options.serviceName;
    this.maxRetries = options.maxRetries ?? 5;
    this.retryDelayMs = options.retryDelayMs ?? 1500;
    this.prefetch = options.prefetch ?? 10;
  }

  get isConnected(): boolean {
    return this.connection !== null && this.channel !== null;
  }

  /**
   * Connects to RabbitMQ with bounded exponential backoff.
   * Returns `true` if connected, `false` if all retries failed (allowing graceful fallback).
   */
  async connect(): Promise<boolean> {
    if (this.isConnected) {
      return true;
    }
    if (this.connectingPromise) {
      return this.connectingPromise;
    }

    this.connectingPromise = this.connectWithRetry();
    try {
      return await this.connectingPromise;
    } finally {
      this.connectingPromise = null;
    }
  }

  private async connectWithRetry(): Promise<boolean> {
    for (let attempt = 1; attempt <= this.maxRetries; attempt++) {
      if (this.isClosing) {
        return false;
      }
      try {
        const conn = await amqplib.connect(this.url);
        const ch = await conn.createChannel();
        await ch.prefetch(this.prefetch);
        await ch.assertExchange(this.exchange, 'topic', { durable: true });
        await ch.assertExchange(this.deadLetterExchange, 'topic', { durable: true });

        conn.on('error', (err) => {
          console.error(`[RabbitMQ:${this.serviceName}] Connection error:`, err.message);
        });

        conn.on('close', () => {
          this.connection = null;
          this.channel = null;
          if (!this.isClosing) {
            console.warn(`[RabbitMQ:${this.serviceName}] Connection closed; scheduling reconnect...`);
            this.scheduleReconnect();
          }
        });

        this.connection = conn;
        this.channel = ch;

        // Re-bind any registered consumers after a reconnect
        for (const consumer of this.consumers) {
          await this.bindConsumer(consumer.options, consumer.handler);
        }

        return true;
      } catch (err) {
        const delay = this.retryDelayMs * Math.min(attempt, 5);
        console.warn(
          `[RabbitMQ:${this.serviceName}] Connect attempt ${attempt}/${this.maxRetries} failed: ${
            err instanceof Error ? err.message : String(err)
          }`,
        );
        if (attempt < this.maxRetries) {
          await new Promise((resolve) => setTimeout(resolve, delay));
        }
      }
    }
    return false;
  }

  private scheduleReconnect(): void {
    setTimeout(() => {
      if (!this.isClosing && !this.isConnected) {
        void this.connect();
      }
    }, this.retryDelayMs * 2);
  }

  /**
   * Publishes an event envelope to the Eluntra topic exchange.
   * Returns `true` if published, `false` if broker is unavailable.
   */
  async publish<TPayload>(
    event: EventEnvelope<TPayload>,
    routingKey: string = event.type,
    publishOptions?: Options.Publish,
  ): Promise<boolean> {
    if (!this.isConnected) {
      const ok = await this.connect();
      if (!ok || !this.channel) {
        console.warn(
          `[RabbitMQ:${this.serviceName}] Broker unavailable; skipped publishing ${routingKey} (${event.id})`,
        );
        return false;
      }
    }

    const buffer = Buffer.from(JSON.stringify(event), 'utf-8');
    return this.channel!.publish(this.exchange, routingKey, buffer, {
      persistent: true,
      contentType: 'application/json',
      messageId: event.id,
      correlationId: event.correlationId,
      timestamp: Date.now(),
      appId: this.serviceName,
      ...publishOptions,
    });
  }

  /**
   * Registers a durable queue consumer bound to one or more routing keys,
   * with automatic dead-letter routing on unhandled errors.
   */
  async consume<TPayload = Record<string, unknown>>(
    options: ConsumeOptions,
    handler: EventHandler<TPayload>,
  ): Promise<boolean> {
    this.consumers.push({ options, handler });
    if (!this.isConnected) {
      const ok = await this.connect();
      if (!ok) {
        return false;
      }
      // connect() already binds all registered consumers
      return true;
    }
    await this.bindConsumer(options, handler);
    return true;
  }

  private async bindConsumer<TPayload>(
    options: ConsumeOptions,
    handler: EventHandler<TPayload>,
  ): Promise<void> {
    if (!this.channel) {
      return;
    }
    const ch = this.channel;
    if (options.prefetch) {
      await ch.prefetch(options.prefetch);
    }

    const dlqName = `${options.queue}.dlq`;
    await ch.assertQueue(dlqName, { durable: true });
    await ch.bindQueue(dlqName, this.deadLetterExchange, options.queue);

    await ch.assertQueue(options.queue, {
      durable: options.durable ?? true,
      deadLetterExchange: this.deadLetterExchange,
      deadLetterRoutingKey: options.queue,
    });

    for (const key of options.routingKeys) {
      await ch.bindQueue(options.queue, this.exchange, key);
    }

    await ch.consume(options.queue, async (msg) => {
      if (!msg) {
        return;
      }
      try {
        const parsed = JSON.parse(msg.content.toString('utf-8')) as EventEnvelope<TPayload>;
        await handler(parsed, msg);
        ch.ack(msg);
      } catch (err) {
        console.error(
          `[RabbitMQ:${this.serviceName}] Consumer error on queue ${options.queue}:`,
          err instanceof Error ? err.message : String(err),
        );
        // Reject without requeue so message routes to DLQ
        ch.nack(msg, false, false);
      }
    });
  }

  async close(): Promise<void> {
    this.isClosing = true;
    try {
      await this.channel?.close();
    } catch {
      // ignore close errors
    }
    try {
      await this.connection?.close();
    } catch {
      // ignore close errors
    }
    this.channel = null;
    this.connection = null;
  }
}
