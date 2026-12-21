export interface RequestContext {
  tenantId: string;
  userId: string;
  authorization?: string;
}

export interface ChatAttachment {
  fileId?: string;
  name: string;
  mimeType?: string;
  sizeBytes?: number;
  url?: string;
}

export type ActionStatus = 'queued' | 'completed' | 'offline_fallback' | 'failed';

export interface ActionCard {
  tool: string;
  label: string;
  service: string;
  route: string;
  status: ActionStatus;
  jobId?: string;
  summary: string;
  data?: Record<string, unknown>;
}

export interface TokenUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface ChatResponsePayload {
  reply: string;
  interactionId: string;
  sessionId: string;
  model: string;
  actions: ActionCard[];
  usage?: TokenUsage;
  substitutedModelNote?: string;
}

export interface StoredChatMessage {
  id: string;
  sessionId: string;
  role: 'user' | 'assistant' | 'system' | 'tool';
  content: string;
  interactionId?: string | null;
  model?: string | null;
  actions: ActionCard[];
  attachments: ChatAttachment[];
  tokenUsage?: TokenUsage;
  createdAt: string;
}

export interface StoredChatSession {
  id: string;
  tenantId: string;
  userId: string;
  title: string;
  model: string;
  lastInteractionId?: string | null;
  createdAt: string;
  updatedAt: string;
  messages?: StoredChatMessage[];
}

export interface SlideOutlineItem {
  slideNumber: number;
  title: string;
  layout: string;
  bulletPoints: string[];
  speakerNotes: string;
  visualSuggestion: string;
}

export interface SlideOutlineResponse {
  title: string;
  subtitle: string;
  audience: string;
  theme: string;
  slideCount: number;
  slides: SlideOutlineItem[];
  model: string;
  interactionId: string;
  usage?: TokenUsage;
}
