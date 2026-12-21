import { Injectable, Logger, NotFoundException } from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { randomUUID } from 'crypto';
import { DatabaseService } from '../database/database.service';
import { loadEnvConfig, resolveGeminiModel } from '../config/env.config';
import { ELUNTRA_SYSTEM_INSTRUCTION, ELUNTRA_TOOLS } from './tools/eluntra-tools';
import { ToolDispatcherService } from './tools/tool-dispatcher.service';
import { ChatRequestDto } from './dto/chat.dto';
import { GenerateRequestDto } from './dto/generate.dto';
import { CreateSlideOutlineDto } from './dto/slide-outline.dto';
import {
  ActionCard,
  ChatAttachment,
  ChatResponsePayload,
  RequestContext,
  SlideOutlineItem,
  SlideOutlineResponse,
  StoredChatMessage,
  StoredChatSession,
  TokenUsage,
} from './types/ai.types';

interface FunctionCallItem {
  id: string;
  name: string;
  arguments: Record<string, unknown>;
}

interface StreamEmitter {
  send: (event: string, data: unknown) => void;
}

const MAX_TOOL_ROUNDS = 5;

const MODEL_COST_PER_MILLION_TOKENS: Record<string, { input: number; output: number }> = {
  'gemini-4-hydrogen': { input: 0.3, output: 1.2 },
  'gemini-4-neon': { input: 1.25, output: 5.0 },
  'gemini-4-carbon': { input: 2.5, output: 10.0 },
  'gemini-3.5-flash-lite': { input: 0.1, output: 0.4 },
  'gemini-3.1-flash-lite': { input: 0.075, output: 0.3 },
};

@Injectable()
export class AiService {
  private readonly logger = new Logger(AiService.name);
  private readonly config = loadEnvConfig();
  private readonly ai: GoogleGenAI | null;

  // In-memory fallback stores when Neon Postgres is not configured/reachable
  private readonly memorySessions = new Map<string, StoredChatSession>();
  private readonly memoryMessages = new Map<string, StoredChatMessage[]>();
  private readonly memoryRequests: Array<{
    id: string;
    tenantId: string;
    userId: string;
    endpoint: string;
    model: string;
    promptTokens: number;
    completionTokens: number;
    totalTokens: number;
    estimatedCostUsd: number;
    latencyMs: number;
    status: string;
    createdAt: string;
  }> = [];

  constructor(
    private readonly db: DatabaseService,
    private readonly toolDispatcher: ToolDispatcherService,
  ) {
    this.ai = this.config.geminiApiKey
      ? new GoogleGenAI({ apiKey: this.config.geminiApiKey })
      : null;

    if (!this.ai) {
      this.logger.warn('GEMINI_API_KEY is not set; AI endpoints will run in fallback mode.');
    }
  }

  async chat(dto: ChatRequestDto, ctx: RequestContext): Promise<ChatResponsePayload> {
    const startTime = Date.now();
    const { model, substitutedFrom } = resolveGeminiModel(dto.model);
    const attachments: ChatAttachment[] = dto.attachments ?? [];

    const session = await this.getOrCreateSession(dto.sessionId, ctx, model, dto.message);
    const previousInteractionId = dto.previousInteractionId || session.lastInteractionId || undefined;
    const userPrompt = this.buildPromptWithAttachments(dto.message, attachments);

    await this.saveMessage({
      sessionId: session.id,
      role: 'user',
      content: dto.message,
      attachments,
      actions: [],
    });

    if (!this.ai) {
      const fallbackReply =
        'Eluntra AI Gateway is running, but GEMINI_API_KEY is not configured on the server yet. Set GEMINI_API_KEY in your environment to enable Gemini 4 Interactions.';
      const interactionId = `local_${randomUUID()}`;
      await this.saveMessage({
        sessionId: session.id,
        role: 'assistant',
        content: fallbackReply,
        interactionId,
        model,
        actions: [],
        attachments: [],
      });
      return {
        reply: fallbackReply,
        interactionId,
        sessionId: session.id,
        model,
        actions: [],
        ...(substitutedFrom
          ? {
              substitutedModelNote: `Model "${substitutedFrom}" is deprecated; automatically routed to "${model}".`,
            }
          : {}),
      };
    }

    const actions: ActionCard[] = [];
    let totalUsage: TokenUsage = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };
    let currentInteractionId = previousInteractionId;
    let nextInput: unknown = userPrompt;
    let finalReply = '';

    try {
      for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
        // Interactions API: system_instruction and tools are interaction-scoped, so re-pass every turn
        const interaction = (await (this.ai.interactions as any).create({
          model,
          input: nextInput,
          system_instruction: ELUNTRA_SYSTEM_INSTRUCTION,
          tools: ELUNTRA_TOOLS,
          store: true,
          ...(currentInteractionId ? { previous_interaction_id: currentInteractionId } : {}),
        })) as any;

        currentInteractionId = interaction?.id || currentInteractionId || `int_${randomUUID()}`;
        totalUsage = this.mergeUsage(totalUsage, this.extractUsage(interaction?.usage));

        const functionCalls = this.extractFunctionCalls(interaction);
        if (functionCalls.length === 0) {
          finalReply = this.extractOutputText(interaction);
          break;
        }

        const functionResults: Array<{
          type: 'function_result';
          call_id: string;
          name: string;
          result: Record<string, unknown>;
        }> = [];

        for (const call of functionCalls) {
          const dispatched = await this.toolDispatcher.dispatch(call.name, call.arguments, ctx);
          actions.push(dispatched.action);
          functionResults.push({
            type: 'function_result',
            call_id: call.id,
            name: call.name,
            result: dispatched.toolResponsePayload,
          });
        }

        nextInput = functionResults;
      }

      if (!finalReply) {
        finalReply =
          actions.length > 0
            ? actions.map((a) => a.summary).join('\n')
            : 'I have processed your request.';
      }

      const interactionId = currentInteractionId || `int_${randomUUID()}`;
      await this.updateSessionInteraction(session.id, interactionId, model);
      await this.saveMessage({
        sessionId: session.id,
        role: 'assistant',
        content: finalReply,
        interactionId,
        model,
        actions,
        attachments: [],
        tokenUsage: totalUsage,
      });

      await this.recordUsage({
        ctx,
        sessionId: session.id,
        endpoint: 'POST /ai/chat',
        model,
        interactionId,
        usage: totalUsage,
        latencyMs: Date.now() - startTime,
        status: 'completed',
        metadata: { toolCount: actions.length, attachmentCount: attachments.length },
      });

      return {
        reply: finalReply,
        interactionId,
        sessionId: session.id,
        model,
        actions,
        usage: totalUsage,
        ...(substitutedFrom
          ? {
              substitutedModelNote: `Model "${substitutedFrom}" is deprecated; automatically routed to "${model}".`,
            }
          : {}),
      };
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : String(error);
      this.logger.error(`Chat interaction failed: ${errMsg}`);
      await this.recordUsage({
        ctx,
        sessionId: session.id,
        endpoint: 'POST /ai/chat',
        model,
        interactionId: currentInteractionId,
        usage: totalUsage,
        latencyMs: Date.now() - startTime,
        status: 'failed',
        errorMessage: errMsg,
      });
      throw error;
    }
  }

  async chatStream(
    dto: ChatRequestDto,
    ctx: RequestContext,
    emitter: StreamEmitter,
  ): Promise<void> {
    const startTime = Date.now();
    const { model, substitutedFrom } = resolveGeminiModel(dto.model);
    const attachments: ChatAttachment[] = dto.attachments ?? [];

    const session = await this.getOrCreateSession(dto.sessionId, ctx, model, dto.message);
    const previousInteractionId = dto.previousInteractionId || session.lastInteractionId || undefined;
    const userPrompt = this.buildPromptWithAttachments(dto.message, attachments);

    emitter.send('session', {
      sessionId: session.id,
      model,
      ...(substitutedFrom
        ? {
            substitutedModelNote: `Model "${substitutedFrom}" is deprecated; automatically routed to "${model}".`,
          }
        : {}),
    });

    await this.saveMessage({
      sessionId: session.id,
      role: 'user',
      content: dto.message,
      attachments,
      actions: [],
    });

    if (!this.ai) {
      const fallbackReply =
        'Eluntra AI Gateway is running, but GEMINI_API_KEY is not configured on the server yet.';
      const interactionId = `local_${randomUUID()}`;
      emitter.send('delta', { text: fallbackReply });
      emitter.send('done', {
        reply: fallbackReply,
        interactionId,
        sessionId: session.id,
        model,
        actions: [],
      });
      return;
    }

    const actions: ActionCard[] = [];
    let totalUsage: TokenUsage = { promptTokens: 0, completionTokens: 0, totalTokens: 0 };
    let currentInteractionId = previousInteractionId;
    let nextInput: unknown = userPrompt;
    let accumulatedReply = '';

    try {
      for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
        const stream = (await (this.ai.interactions as any).create({
          model,
          input: nextInput,
          system_instruction: ELUNTRA_SYSTEM_INSTRUCTION,
          tools: ELUNTRA_TOOLS,
          store: true,
          stream: true,
          ...(currentInteractionId ? { previous_interaction_id: currentInteractionId } : {}),
        })) as AsyncIterable<any>;

        let roundText = '';
        let completedInteraction: any = null;
        const streamedCalls = new Map<string, { id: string; name: string; rawArgs: string }>();
        let activeCallKey = '';

        for await (const event of stream) {
          if (event?.event_type === 'interaction.created' && event?.interaction?.id) {
            currentInteractionId = event.interaction.id;
          }

          if (event?.event_type === 'step.delta' && event?.delta) {
            const delta = event.delta;
            if (delta.type === 'text' && typeof delta.text === 'string') {
              roundText += delta.text;
              accumulatedReply += delta.text;
              emitter.send('delta', { text: delta.text });
            } else if (delta.type === 'function_call' || delta.arguments_delta) {
              const key = String(delta.id || activeCallKey || `call_${streamedCalls.size}`);
              activeCallKey = key;
              const existing = streamedCalls.get(key) || {
                id: String(delta.id || key),
                name: String(delta.name || ''),
                rawArgs: '',
              };
              if (delta.name) existing.name = String(delta.name);
              if (delta.id) existing.id = String(delta.id);
              if (typeof delta.arguments_delta === 'string') {
                existing.rawArgs += delta.arguments_delta;
              } else if (delta.arguments && typeof delta.arguments === 'object') {
                existing.rawArgs = JSON.stringify(delta.arguments);
              }
              streamedCalls.set(key, existing);
            }
          }

          if (event?.event_type === 'interaction.completed' && event?.interaction) {
            completedInteraction = event.interaction;
            if (event.interaction.id) {
              currentInteractionId = event.interaction.id;
            }
            totalUsage = this.mergeUsage(totalUsage, this.extractUsage(event.interaction.usage));
          }
        }

        // Prefer authoritative function_call steps from completedInteraction if available
        let functionCalls = completedInteraction
          ? this.extractFunctionCalls(completedInteraction)
          : [];

        if (functionCalls.length === 0 && streamedCalls.size > 0) {
          functionCalls = Array.from(streamedCalls.values())
            .filter((c) => c.name)
            .map((c) => ({
              id: c.id,
              name: c.name,
              arguments: this.safeParseJson(c.rawArgs),
            }));
        }

        if (functionCalls.length === 0) {
          if (!roundText && completedInteraction) {
            const fallbackText = this.extractOutputText(completedInteraction);
            if (fallbackText) {
              accumulatedReply += fallbackText;
              emitter.send('delta', { text: fallbackText });
            }
          }
          break;
        }

        const functionResults: Array<{
          type: 'function_result';
          call_id: string;
          name: string;
          result: Record<string, unknown>;
        }> = [];

        for (const call of functionCalls) {
          emitter.send('tool_call', {
            callId: call.id,
            tool: call.name,
            arguments: call.arguments,
          });

          const dispatched = await this.toolDispatcher.dispatch(call.name, call.arguments, ctx);
          actions.push(dispatched.action);

          emitter.send('tool_result', {
            callId: call.id,
            action: dispatched.action,
          });

          functionResults.push({
            type: 'function_result',
            call_id: call.id,
            name: call.name,
            result: dispatched.toolResponsePayload,
          });
        }

        nextInput = functionResults;
      }

      const finalReply =
        accumulatedReply.trim() ||
        (actions.length > 0
          ? actions.map((a) => a.summary).join('\n')
          : 'I have processed your request.');

      const interactionId = currentInteractionId || `int_${randomUUID()}`;
      await this.updateSessionInteraction(session.id, interactionId, model);
      await this.saveMessage({
        sessionId: session.id,
        role: 'assistant',
        content: finalReply,
        interactionId,
        model,
        actions,
        attachments: [],
        tokenUsage: totalUsage,
      });

      await this.recordUsage({
        ctx,
        sessionId: session.id,
        endpoint: 'POST /ai/chat/stream',
        model,
        interactionId,
        usage: totalUsage,
        latencyMs: Date.now() - startTime,
        status: 'completed',
        metadata: { toolCount: actions.length, stream: true },
      });

      emitter.send('done', {
        reply: finalReply,
        interactionId,
        sessionId: session.id,
        model,
        actions,
        usage: totalUsage,
      });
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : String(error);
      this.logger.error(`Streaming chat failed: ${errMsg}`);
      await this.recordUsage({
        ctx,
        sessionId: session.id,
        endpoint: 'POST /ai/chat/stream',
        model,
        interactionId: currentInteractionId,
        usage: totalUsage,
        latencyMs: Date.now() - startTime,
        status: 'failed',
        errorMessage: errMsg,
      });
      emitter.send('error', { message: errMsg });
    }
  }

  async getSession(sessionId: string, ctx: RequestContext): Promise<StoredChatSession> {
    if (this.db.isConnected()) {
      const sessionRes = await this.db.query(
        `SELECT id, tenant_id, user_id, title, model, last_interaction_id, created_at, updated_at
         FROM chat_sessions
         WHERE id = $1 AND tenant_id = $2`,
        [sessionId, ctx.tenantId],
      );

      if (sessionRes && sessionRes.rows.length > 0) {
        const row = sessionRes.rows[0];
        const msgRes = await this.db.query(
          `SELECT id, session_id, role, content, interaction_id, model, actions, attachments, token_usage, created_at
           FROM chat_messages
           WHERE session_id = $1
           ORDER BY created_at ASC`,
          [sessionId],
        );

        return {
          id: row.id,
          tenantId: row.tenant_id,
          userId: row.user_id,
          title: row.title,
          model: row.model,
          lastInteractionId: row.last_interaction_id,
          createdAt: new Date(row.created_at).toISOString(),
          updatedAt: new Date(row.updated_at).toISOString(),
          messages: (msgRes?.rows || []).map((m: Record<string, any>) => ({
            id: m.id,
            sessionId: m.session_id,
            role: m.role,
            content: m.content,
            interactionId: m.interaction_id,
            model: m.model,
            actions: Array.isArray(m.actions) ? m.actions : [],
            attachments: Array.isArray(m.attachments) ? m.attachments : [],
            tokenUsage: m.token_usage || undefined,
            createdAt: new Date(m.created_at).toISOString(),
          })),
        };
      }
    }

    const memSession = this.memorySessions.get(sessionId);
    if (!memSession || memSession.tenantId !== ctx.tenantId) {
      throw new NotFoundException(`Chat session "${sessionId}" not found.`);
    }

    return {
      ...memSession,
      messages: this.memoryMessages.get(sessionId) || [],
    };
  }

  async listSessions(ctx: RequestContext, limit = 25): Promise<StoredChatSession[]> {
    const safeLimit = Math.min(Math.max(limit, 1), 100);
    if (this.db.isConnected()) {
      const res = await this.db.query(
        `SELECT id, tenant_id, user_id, title, model, last_interaction_id, created_at, updated_at
         FROM chat_sessions
         WHERE tenant_id = $1 AND user_id = $2
         ORDER BY updated_at DESC
         LIMIT $3`,
        [ctx.tenantId, ctx.userId, safeLimit],
      );
      if (res) {
        return res.rows.map((row: Record<string, any>) => ({
          id: row.id,
          tenantId: row.tenant_id,
          userId: row.user_id,
          title: row.title,
          model: row.model,
          lastInteractionId: row.last_interaction_id,
          createdAt: new Date(row.created_at).toISOString(),
          updatedAt: new Date(row.updated_at).toISOString(),
        }));
      }
    }

    return Array.from(this.memorySessions.values())
      .filter((s) => s.tenantId === ctx.tenantId && s.userId === ctx.userId)
      .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
      .slice(0, safeLimit);
  }

  async generate(dto: GenerateRequestDto, ctx: RequestContext) {
    const startTime = Date.now();
    const { model, substitutedFrom } = resolveGeminiModel(dto.model);

    if (!this.ai) {
      return {
        text: 'GEMINI_API_KEY is not configured on ai-gateway.',
        model,
        interactionId: `local_${randomUUID()}`,
        usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
      };
    }

    const generationConfig: Record<string, unknown> = {};
    if (dto.temperature !== undefined) generationConfig.temperature = dto.temperature;
    if (dto.maxOutputTokens !== undefined) generationConfig.max_output_tokens = dto.maxOutputTokens;

    try {
      const interaction = (await (this.ai.interactions as any).create({
        model,
        input: dto.prompt,
        ...(dto.systemInstruction ? { system_instruction: dto.systemInstruction } : {}),
        ...(dto.previousInteractionId ? { previous_interaction_id: dto.previousInteractionId } : {}),
        ...(Object.keys(generationConfig).length > 0 ? { generation_config: generationConfig } : {}),
        ...(dto.responseSchema ? { response_format: dto.responseSchema } : {}),
        store: true,
      })) as any;

      const text = this.extractOutputText(interaction);
      const usage = this.extractUsage(interaction?.usage);
      const interactionId = interaction?.id || `int_${randomUUID()}`;

      await this.recordUsage({
        ctx,
        endpoint: 'POST /ai/generate',
        model,
        interactionId,
        usage,
        latencyMs: Date.now() - startTime,
        status: 'completed',
      });

      return {
        text,
        parsed: dto.responseSchema ? this.safeParseJson(text) : undefined,
        model,
        interactionId,
        usage,
        ...(substitutedFrom
          ? {
              substitutedModelNote: `Model "${substitutedFrom}" is deprecated; automatically routed to "${model}".`,
            }
          : {}),
      };
    } catch (error) {
      const errMsg = error instanceof Error ? error.message : String(error);
      await this.recordUsage({
        ctx,
        endpoint: 'POST /ai/generate',
        model,
        usage: { promptTokens: 0, completionTokens: 0, totalTokens: 0 },
        latencyMs: Date.now() - startTime,
        status: 'failed',
        errorMessage: errMsg,
      });
      throw error;
    }
  }

  async createSlideOutline(
    dto: CreateSlideOutlineDto,
    ctx: RequestContext,
  ): Promise<SlideOutlineResponse> {
    const startTime = Date.now();
    const { model } = resolveGeminiModel(dto.model);
    const slideCount = dto.slideCount ?? 10;
    const audience = dto.audience ?? 'Executive stakeholders';
    const tone = dto.tone ?? 'Clear, executive, and actionable';

    const schema = {
      type: 'object',
      properties: {
        title: { type: 'string' },
        subtitle: { type: 'string' },
        audience: { type: 'string' },
        theme: { type: 'string' },
        slides: {
          type: 'array',
          items: {
            type: 'object',
            properties: {
              slideNumber: { type: 'integer' },
              title: { type: 'string' },
              layout: {
                type: 'string',
                enum: [
                  'title_slide',
                  'agenda',
                  'two_column',
                  'metrics_grid',
                  'content_bullets',
                  'comparison',
                  'timeline',
                  'closing_cta',
                ],
              },
              bulletPoints: { type: 'array', items: { type: 'string' } },
              speakerNotes: { type: 'string' },
              visualSuggestion: { type: 'string' },
            },
            required: [
              'slideNumber',
              'title',
              'layout',
              'bulletPoints',
              'speakerNotes',
              'visualSuggestion',
            ],
          },
        },
      },
      required: ['title', 'subtitle', 'audience', 'theme', 'slides'],
    };

    if (!this.ai) {
      const fallbackSlides: SlideOutlineItem[] = Array.from({ length: slideCount }, (_, idx) => ({
        slideNumber: idx + 1,
        title: idx === 0 ? dto.topic : `Section ${idx}: Key Insights`,
        layout: idx === 0 ? 'title_slide' : idx === slideCount - 1 ? 'closing_cta' : 'content_bullets',
        bulletPoints: [
          `Key point for ${dto.topic} (slide ${idx + 1})`,
          'Configure GEMINI_API_KEY on ai-gateway for full AI-authored slide copy.',
        ],
        speakerNotes: `Presenter talking points for slide ${idx + 1}.`,
        visualSuggestion: 'Clean corporate diagram matching brand palette.',
      }));

      return {
        title: dto.topic,
        subtitle: `Prepared for ${audience}`,
        audience,
        theme: dto.brandContext || 'Modern Corporate Navy & Teal',
        slideCount: fallbackSlides.length,
        slides: fallbackSlides,
        model,
        interactionId: `local_${randomUUID()}`,
      };
    }

    const promptParts = [
      `Create a ${slideCount}-slide presentation outline on: "${dto.topic}".`,
      `Target audience: ${audience}.`,
      `Tone: ${tone}.`,
      dto.brandContext ? `Brand guidelines / context: ${dto.brandContext}.` : '',
      dto.sourceDocumentText
        ? `Source material to synthesize:\n${dto.sourceDocumentText.slice(0, 12000)}`
        : '',
      'Return ONLY valid JSON matching the requested schema.',
    ].filter(Boolean);

    const interaction = (await (this.ai.interactions as any).create({
      model,
      input: promptParts.join('\n\n'),
      system_instruction:
        'You are Eluntra Present, an expert executive presentation architect. Produce crisp, non-repetitive slide outlines with strong narrative flow, concise bullet points, and actionable speaker notes.',
      response_format: schema,
      store: true,
    })) as any;

    const rawText = this.extractOutputText(interaction);
    const parsed = this.safeParseJson(rawText);
    const usage = this.extractUsage(interaction?.usage);
    const interactionId = interaction?.id || `int_${randomUUID()}`;

    await this.recordUsage({
      ctx,
      endpoint: 'POST /ai/create-slide-outline',
      model,
      interactionId,
      usage,
      latencyMs: Date.now() - startTime,
      status: 'completed',
      metadata: { slideCount },
    });

    const slides = Array.isArray(parsed.slides) ? (parsed.slides as SlideOutlineItem[]) : [];

    return {
      title: String(parsed.title || dto.topic),
      subtitle: String(parsed.subtitle || `Prepared for ${audience}`),
      audience: String(parsed.audience || audience),
      theme: String(parsed.theme || dto.brandContext || 'Modern Corporate'),
      slideCount: slides.length,
      slides,
      model,
      interactionId,
      usage,
    };
  }

  async getUsage(ctx: RequestContext, days = 30) {
    const safeDays = Math.min(Math.max(days, 1), 365);

    if (this.db.isConnected()) {
      const summaryRes = await this.db.query(
        `SELECT provider, model,
                SUM(request_count)::int AS requests,
                SUM(prompt_tokens)::bigint AS prompt_tokens,
                SUM(completion_tokens)::bigint AS completion_tokens,
                SUM(total_tokens)::bigint AS total_tokens,
                SUM(estimated_cost_usd)::numeric(14,6) AS estimated_cost_usd
         FROM provider_usage
         WHERE tenant_id = $1 AND period_date >= CURRENT_DATE - ($2::int * INTERVAL '1 day')
         GROUP BY provider, model
         ORDER BY total_tokens DESC`,
        [ctx.tenantId, safeDays],
      );

      const recentRes = await this.db.query(
        `SELECT id, endpoint, provider, model, interaction_id, prompt_tokens, completion_tokens,
                total_tokens, estimated_cost_usd, latency_ms, status, created_at
         FROM ai_requests
         WHERE tenant_id = $1
         ORDER BY created_at DESC
         LIMIT 25`,
        [ctx.tenantId],
      );

      if (summaryRes && recentRes) {
        const byModel = summaryRes.rows.map((r: Record<string, any>) => ({
          provider: r.provider,
          model: r.model,
          requests: Number(r.requests || 0),
          promptTokens: Number(r.prompt_tokens || 0),
          completionTokens: Number(r.completion_tokens || 0),
          totalTokens: Number(r.total_tokens || 0),
          estimatedCostUsd: Number(r.estimated_cost_usd || 0),
        }));

        const totals = byModel.reduce(
          (
            acc: {
              requests: number;
              promptTokens: number;
              completionTokens: number;
              totalTokens: number;
              estimatedCostUsd: number;
            },
            row: {
              requests: number;
              promptTokens: number;
              completionTokens: number;
              totalTokens: number;
              estimatedCostUsd: number;
            },
          ) => ({
            requests: acc.requests + row.requests,
            promptTokens: acc.promptTokens + row.promptTokens,
            completionTokens: acc.completionTokens + row.completionTokens,
            totalTokens: acc.totalTokens + row.totalTokens,
            estimatedCostUsd: Number((acc.estimatedCostUsd + row.estimatedCostUsd).toFixed(6)),
          }),
          { requests: 0, promptTokens: 0, completionTokens: 0, totalTokens: 0, estimatedCostUsd: 0 },
        );

        return {
          tenantId: ctx.tenantId,
          windowDays: safeDays,
          source: 'postgres',
          totals,
          byModel,
          recentRequests: recentRes.rows.map((r: Record<string, any>) => ({
            id: r.id,
            endpoint: r.endpoint,
            provider: r.provider,
            model: r.model,
            interactionId: r.interaction_id,
            promptTokens: Number(r.prompt_tokens || 0),
            completionTokens: Number(r.completion_tokens || 0),
            totalTokens: Number(r.total_tokens || 0),
            estimatedCostUsd: Number(r.estimated_cost_usd || 0),
            latencyMs: Number(r.latency_ms || 0),
            status: r.status,
            createdAt: new Date(r.created_at).toISOString(),
          })),
        };
      }
    }

    // In-memory fallback telemetry
    const tenantReqs = this.memoryRequests.filter((r) => r.tenantId === ctx.tenantId);
    const byModelMap = new Map<
      string,
      {
        provider: string;
        model: string;
        requests: number;
        promptTokens: number;
        completionTokens: number;
        totalTokens: number;
        estimatedCostUsd: number;
      }
    >();

    for (const r of tenantReqs) {
      const existing = byModelMap.get(r.model) || {
        provider: 'google-gemini',
        model: r.model,
        requests: 0,
        promptTokens: 0,
        completionTokens: 0,
        totalTokens: 0,
        estimatedCostUsd: 0,
      };
      existing.requests += 1;
      existing.promptTokens += r.promptTokens;
      existing.completionTokens += r.completionTokens;
      existing.totalTokens += r.totalTokens;
      existing.estimatedCostUsd = Number((existing.estimatedCostUsd + r.estimatedCostUsd).toFixed(6));
      byModelMap.set(r.model, existing);
    }

    const byModel = Array.from(byModelMap.values());
    const totals = byModel.reduce(
      (acc, row) => ({
        requests: acc.requests + row.requests,
        promptTokens: acc.promptTokens + row.promptTokens,
        completionTokens: acc.completionTokens + row.completionTokens,
        totalTokens: acc.totalTokens + row.totalTokens,
        estimatedCostUsd: Number((acc.estimatedCostUsd + row.estimatedCostUsd).toFixed(6)),
      }),
      { requests: 0, promptTokens: 0, completionTokens: 0, totalTokens: 0, estimatedCostUsd: 0 },
    );

    return {
      tenantId: ctx.tenantId,
      windowDays: safeDays,
      source: 'memory',
      totals,
      byModel,
      recentRequests: tenantReqs.slice(-25).reverse(),
    };
  }

  private async getOrCreateSession(
    sessionId: string | undefined,
    ctx: RequestContext,
    model: string,
    firstMessage: string,
  ): Promise<StoredChatSession> {
    if (sessionId) {
      if (this.db.isConnected()) {
        const res = await this.db.query(
          `SELECT id, tenant_id, user_id, title, model, last_interaction_id, created_at, updated_at
           FROM chat_sessions
           WHERE id = $1 AND tenant_id = $2`,
          [sessionId, ctx.tenantId],
        );
        if (res && res.rows.length > 0) {
          const row = res.rows[0];
          return {
            id: row.id,
            tenantId: row.tenant_id,
            userId: row.user_id,
            title: row.title,
            model: row.model,
            lastInteractionId: row.last_interaction_id,
            createdAt: new Date(row.created_at).toISOString(),
            updatedAt: new Date(row.updated_at).toISOString(),
          };
        }
      }
      const existingMem = this.memorySessions.get(sessionId);
      if (existingMem && existingMem.tenantId === ctx.tenantId) {
        return existingMem;
      }
    }

    const id = this.isValidUuid(sessionId) ? sessionId! : randomUUID();
    const title = firstMessage.trim().slice(0, 80) || 'New Eluntra Chat';
    const now = new Date().toISOString();

    if (this.db.isConnected()) {
      await this.db.query(
        `INSERT INTO chat_sessions (id, tenant_id, user_id, title, model)
         VALUES ($1, $2, $3, $4, $5)
         ON CONFLICT (id) DO NOTHING`,
        [id, ctx.tenantId, ctx.userId, title, model],
      );
    }

    const session: StoredChatSession = {
      id,
      tenantId: ctx.tenantId,
      userId: ctx.userId,
      title,
      model,
      lastInteractionId: null,
      createdAt: now,
      updatedAt: now,
    };
    this.memorySessions.set(id, session);
    if (!this.memoryMessages.has(id)) {
      this.memoryMessages.set(id, []);
    }
    return session;
  }

  private async updateSessionInteraction(
    sessionId: string,
    interactionId: string,
    model: string,
  ): Promise<void> {
    const now = new Date().toISOString();
    if (this.db.isConnected()) {
      await this.db.query(
        `UPDATE chat_sessions
         SET last_interaction_id = $1, model = $2, updated_at = NOW()
         WHERE id = $3`,
        [interactionId, model, sessionId],
      );
    }
    const existing = this.memorySessions.get(sessionId);
    if (existing) {
      existing.lastInteractionId = interactionId;
      existing.model = model;
      existing.updatedAt = now;
    }
  }

  private async saveMessage(input: {
    sessionId: string;
    role: 'user' | 'assistant' | 'system' | 'tool';
    content: string;
    interactionId?: string;
    model?: string;
    actions: ActionCard[];
    attachments: ChatAttachment[];
    tokenUsage?: TokenUsage;
  }): Promise<void> {
    const id = randomUUID();
    const now = new Date().toISOString();

    if (this.db.isConnected()) {
      await this.db.query(
        `INSERT INTO chat_messages (id, session_id, role, content, interaction_id, model, actions, attachments, token_usage)
         VALUES ($1, $2, $3, $4, $5, $6, $7::jsonb, $8::jsonb, $9::jsonb)`,
        [
          id,
          input.sessionId,
          input.role,
          input.content,
          input.interactionId || null,
          input.model || null,
          JSON.stringify(input.actions || []),
          JSON.stringify(input.attachments || []),
          JSON.stringify(input.tokenUsage || {}),
        ],
      );
    }

    const list = this.memoryMessages.get(input.sessionId) || [];
    list.push({
      id,
      sessionId: input.sessionId,
      role: input.role,
      content: input.content,
      interactionId: input.interactionId || null,
      model: input.model || null,
      actions: input.actions,
      attachments: input.attachments,
      tokenUsage: input.tokenUsage,
      createdAt: now,
    });
    this.memoryMessages.set(input.sessionId, list);
  }

  private async recordUsage(params: {
    ctx: RequestContext;
    sessionId?: string;
    endpoint: string;
    model: string;
    interactionId?: string;
    usage: TokenUsage;
    latencyMs: number;
    status: 'completed' | 'failed';
    errorMessage?: string;
    metadata?: Record<string, unknown>;
  }): Promise<void> {
    const cost = this.estimateCostUsd(params.model, params.usage);

    if (this.db.isConnected()) {
      await this.db.query(
        `INSERT INTO ai_requests (
           tenant_id, user_id, session_id, endpoint, provider, model, interaction_id,
           prompt_tokens, completion_tokens, total_tokens, estimated_cost_usd,
           latency_ms, status, error_message, request_metadata
         ) VALUES ($1, $2, $3, $4, 'google-gemini', $5, $6, $7, $8, $9, $10, $11, $12, $13, $14::jsonb)`,
        [
          params.ctx.tenantId,
          params.ctx.userId,
          params.sessionId || null,
          params.endpoint,
          params.model,
          params.interactionId || null,
          params.usage.promptTokens,
          params.usage.completionTokens,
          params.usage.totalTokens,
          cost,
          params.latencyMs,
          params.status,
          params.errorMessage || null,
          JSON.stringify(params.metadata || {}),
        ],
      );

      await this.db.query(
        `INSERT INTO provider_usage (
           tenant_id, user_id, provider, model, request_count,
           prompt_tokens, completion_tokens, total_tokens, estimated_cost_usd, period_date
         ) VALUES ($1, $2, 'google-gemini', $3, 1, $4, $5, $6, $7, CURRENT_DATE)
         ON CONFLICT (tenant_id, user_id, provider, model, period_date)
         DO UPDATE SET
           request_count = provider_usage.request_count + 1,
           prompt_tokens = provider_usage.prompt_tokens + EXCLUDED.prompt_tokens,
           completion_tokens = provider_usage.completion_tokens + EXCLUDED.completion_tokens,
           total_tokens = provider_usage.total_tokens + EXCLUDED.total_tokens,
           estimated_cost_usd = provider_usage.estimated_cost_usd + EXCLUDED.estimated_cost_usd,
           updated_at = NOW()`,
        [
          params.ctx.tenantId,
          params.ctx.userId,
          params.model,
          params.usage.promptTokens,
          params.usage.completionTokens,
          params.usage.totalTokens,
          cost,
        ],
      );
    }

    this.memoryRequests.push({
      id: randomUUID(),
      tenantId: params.ctx.tenantId,
      userId: params.ctx.userId,
      endpoint: params.endpoint,
      model: params.model,
      promptTokens: params.usage.promptTokens,
      completionTokens: params.usage.completionTokens,
      totalTokens: params.usage.totalTokens,
      estimatedCostUsd: cost,
      latencyMs: params.latencyMs,
      status: params.status,
      createdAt: new Date().toISOString(),
    });
    if (this.memoryRequests.length > 500) {
      this.memoryRequests.shift();
    }
  }

  private buildPromptWithAttachments(message: string, attachments: ChatAttachment[]): string {
    if (!attachments.length) return message;
    const summary = attachments
      .map((a, idx) => {
        const sizeLabel = a.sizeBytes ? `${(a.sizeBytes / (1024 * 1024)).toFixed(2)} MB` : 'unknown size';
        return `${idx + 1}. name="${a.name}", mimeType="${a.mimeType || 'unknown'}", size="${sizeLabel}"${a.fileId ? `, fileId="${a.fileId}"` : ''}`;
      })
      .join('\n');
    return `${message}\n\n[Attached files metadata]\n${summary}`;
  }

  private extractFunctionCalls(interaction: any): FunctionCallItem[] {
    const calls: FunctionCallItem[] = [];
    const steps: any[] = Array.isArray(interaction?.steps) ? interaction.steps : [];

    for (const step of steps) {
      if (step?.type === 'function_call' && step?.name) {
        calls.push({
          id: String(step.id || step.call_id || randomUUID()),
          name: String(step.name),
          arguments:
            step.arguments && typeof step.arguments === 'object'
              ? (step.arguments as Record<string, unknown>)
              : typeof step.arguments === 'string'
                ? this.safeParseJson(step.arguments)
                : {},
        });
      } else if (step?.type === 'model_output' && Array.isArray(step?.content)) {
        for (const item of step.content) {
          if (item?.type === 'function_call' && item?.name) {
            calls.push({
              id: String(item.id || item.call_id || randomUUID()),
              name: String(item.name),
              arguments:
                item.arguments && typeof item.arguments === 'object'
                  ? (item.arguments as Record<string, unknown>)
                  : typeof item.arguments === 'string'
                    ? this.safeParseJson(item.arguments)
                    : {},
            });
          }
        }
      }
    }

    return calls;
  }

  private extractOutputText(interaction: any): string {
    if (typeof interaction?.output_text === 'string' && interaction.output_text.trim().length > 0) {
      return interaction.output_text;
    }

    const steps: any[] = Array.isArray(interaction?.steps) ? interaction.steps : [];
    const chunks: string[] = [];
    for (const step of steps) {
      if (step?.type === 'model_output' && Array.isArray(step?.content)) {
        for (const item of step.content) {
          if (item?.type === 'text' && typeof item?.text === 'string') {
            chunks.push(item.text);
          }
        }
      } else if (step?.type === 'text' && typeof step?.text === 'string') {
        chunks.push(step.text);
      }
    }
    return chunks.join('').trim();
  }

  private extractUsage(raw: any): TokenUsage {
    const promptTokens = Number(raw?.input_tokens ?? raw?.prompt_tokens ?? raw?.total_input_tokens ?? 0);
    const completionTokens = Number(
      raw?.output_tokens ?? raw?.completion_tokens ?? raw?.total_output_tokens ?? 0,
    );
    const totalTokens = Number(raw?.total_tokens ?? promptTokens + completionTokens);
    return { promptTokens, completionTokens, totalTokens };
  }

  private mergeUsage(a: TokenUsage, b: TokenUsage): TokenUsage {
    return {
      promptTokens: a.promptTokens + b.promptTokens,
      completionTokens: a.completionTokens + b.completionTokens,
      totalTokens: a.totalTokens + b.totalTokens,
    };
  }

  private estimateCostUsd(model: string, usage: TokenUsage): number {
    const rate = MODEL_COST_PER_MILLION_TOKENS[model] || { input: 0.3, output: 1.2 };
    const cost =
      (usage.promptTokens / 1_000_000) * rate.input +
      (usage.completionTokens / 1_000_000) * rate.output;
    return Number(cost.toFixed(6));
  }

  private safeParseJson(raw: string): Record<string, unknown> {
    if (!raw || !raw.trim()) return {};
    try {
      const cleaned = raw
        .trim()
        .replace(/^```(?:json)?\s*/i, '')
        .replace(/\s*```$/, '');
      const parsed = JSON.parse(cleaned);
      return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : {};
    } catch {
      return {};
    }
  }

  private isValidUuid(value?: string): boolean {
    if (!value) return false;
    return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
  }
}
