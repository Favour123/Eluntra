'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Clock,
  Cpu,
  FileText,
  Film,
  Image as ImageIcon,
  Loader2,
  MessageSquare,
  Paperclip,
  RotateCcw,
  Send,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import type { ChatActionCard, ChatAttachmentMeta, ChatResponsePayload } from '@/app/api/v1/chat/route';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  model?: string;
  source?: ChatResponsePayload['source'];
  attachments?: ChatAttachmentMeta[];
  actions?: ChatActionCard[];
  note?: string;
  isError?: boolean;
}

const MODEL_OPTIONS = [
  { id: 'gemini-4-hydrogen', label: 'Hydrogen' },
  { id: 'gemini-4-neon', label: 'Neon' },
  { id: 'gemini-4-carbon', label: 'Carbon' },
] as const;

const STARTER_PROMPTS = [
  { text: 'Compress my PDF below 2MB', tag: 'PDF' },
  { text: 'Merge 3 PDFs into one', tag: 'PDF' },
  { text: 'Compress a 1080p MP4 video', tag: 'Video' },
  { text: 'Create a 10-slide board deck outline', tag: 'Slides' },
  { text: 'Write & export a report to Word/PDF', tag: 'Docs' },
] as const;

function formatBytes(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const idx = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / 1024 ** idx;
  return `${value >= 10 || idx === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[idx]}`;
}

function formatTime(): string {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function getAttachmentIcon(mime: string, name: string) {
  const lower = `${mime} ${name}`.toLowerCase();
  if (lower.includes('video') || lower.endsWith('.mp4') || lower.endsWith('.mov') || lower.endsWith('.webm')) {
    return Film;
  }
  if (lower.includes('image') || /\.(png|jpe?g|webp|gif|avif)$/.test(lower)) {
    return ImageIcon;
  }
  return FileText;
}

function getActionStatusStyle(status: ChatActionCard['status']) {
  switch (status) {
    case 'completed':
      return {
        pill: 'bg-emerald-500/12 text-emerald-700 dark:bg-emerald-400/15 dark:text-emerald-300',
        dot: 'bg-emerald-500',
        label: 'Completed',
      };
    case 'queued':
    case 'processing':
      return {
        pill: 'bg-amber-500/12 text-amber-700 dark:bg-amber-400/15 dark:text-amber-300',
        dot: 'bg-amber-500 animate-pulse',
        label: status === 'queued' ? 'Queued' : 'Processing',
      };
    case 'failed':
      return {
        pill: 'bg-rose-500/12 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300',
        dot: 'bg-rose-500',
        label: 'Failed',
      };
    case 'fallback':
      return {
        pill: 'bg-sky-500/12 text-sky-700 dark:bg-sky-400/15 dark:text-sky-300',
        dot: 'bg-sky-500',
        label: 'Browser Studio',
      };
    default:
      return {
        pill: 'bg-[#088395]/12 text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300',
        dot: 'bg-[#088395] dark:bg-cyan-400',
        label: 'Ready',
      };
  }
}

function renderInlineMarkdown(text: string) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-semibold text-[#0A2239] dark:text-white">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded-md bg-slate-900/6 px-1.5 py-0.5 text-[11px] font-medium text-[#088395] dark:bg-white/10 dark:text-cyan-300"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={idx}>{part}</span>;
  });
}

function renderFormattedText(content: string) {
  const blocks = content.split(/\n{2,}/);
  return blocks.map((block, blockIdx) => {
    const lines = block.split('\n');
    const isList = lines.every((l) => /^\s*([-*]|\d+\.)\s+/.test(l));

    if (isList) {
      return (
        <ul key={blockIdx} className="my-1.5 space-y-1 pl-4 text-[13px] leading-relaxed list-disc">
          {lines.map((line, i) => (
            <li key={i}>{renderInlineMarkdown(line.replace(/^\s*([-*]|\d+\.)\s+/, ''))}</li>
          ))}
        </ul>
      );
    }

    return (
      <p key={blockIdx} className={blockIdx > 0 ? 'mt-2 text-[13px] leading-relaxed' : 'text-[13px] leading-relaxed'}>
        {lines.map((line, i) => (
          <span key={i}>
            {i > 0 && <br />}
            {renderInlineMarkdown(line)}
          </span>
        ))}
      </p>
    );
  });
}

export function EluntraChatWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [model, setModel] = useState<string>(MODEL_OPTIONS[0].id);
  const [interactionId, setInteractionId] = useState<string | null>(null);
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [attachments, setAttachments] = useState<ChatAttachmentMeta[]>([]);
  const [isSending, setIsSending] = useState(false);
  const [lastSource, setLastSource] = useState<ChatResponsePayload['source'] | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      const timer = setTimeout(() => textareaRef.current?.focus(), 140);
      return () => clearTimeout(timer);
    }
  }, [isOpen, messages, isSending]);

  function handleFileSelect(e: React.ChangeEvent<HTMLInputElement>) {
    const selected = Array.from(e.target.files ?? []);
    if (selected.length === 0) return;

    const nextMeta: ChatAttachmentMeta[] = selected.map((file) => ({
      name: file.name,
      type: file.type || 'application/octet-stream',
      size: file.size,
    }));

    setAttachments((prev) => [...prev, ...nextMeta].slice(0, 8));
    e.target.value = '';
  }

  function removeAttachment(index: number) {
    setAttachments((prev) => prev.filter((_, i) => i !== index));
  }

  function handleNewChat() {
    setMessages([]);
    setInteractionId(null);
    setSessionId(null);
    setAttachments([]);
    setLastSource(null);
    setInput('');
    textareaRef.current?.focus();
  }

  async function sendMessage(overrideText?: string) {
    const trimmed = (overrideText ?? input).trim();
    if (!trimmed || isSending) return;

    const currentAttachments = [...attachments];
    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      content: trimmed,
      timestamp: formatTime(),
      attachments: currentAttachments.length > 0 ? currentAttachments : undefined,
    };

    setMessages((prev) => [...prev, userMessage]);
    if (!overrideText) {
      setInput('');
    }
    setAttachments([]);
    setIsSending(true);

    try {
      const response = await fetch('/api/v1/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          interactionId,
          sessionId,
          model,
          attachments: currentAttachments,
        }),
      });

      const data = (await response.json()) as Partial<ChatResponsePayload> & { error?: string };

      if (!response.ok || data.error) {
        throw new Error(data.error || `Chat request failed (${response.status})`);
      }

      if (data.interactionId) {
        setInteractionId(data.interactionId);
      }
      if (data.sessionId) {
        setSessionId(data.sessionId);
      }
      if (data.source) {
        setLastSource(data.source);
      }

      const assistantMessage: ChatMessage = {
        id: `assistant-${Date.now()}`,
        role: 'assistant',
        content: data.reply || 'Done.',
        timestamp: formatTime(),
        model: data.model || model,
        source: data.source,
        actions: Array.isArray(data.actions) ? data.actions : [],
        note: data.note,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      const errorText =
        error instanceof Error ? error.message : 'Unable to reach Eluntra AI right now.';
      setMessages((prev) => [
        ...prev,
        {
          id: `error-${Date.now()}`,
          role: 'assistant',
          content: errorText,
          timestamp: formatTime(),
          isError: true,
        },
      ]);
    } finally {
      setIsSending(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent<HTMLTextAreaElement>) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage();
    }
  }

  return (
    <>
      {/* Floating Chat Panel */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Eluntra AI Chat"
          className="glass-prism animate-dropdown-in fixed right-4 bottom-20 z-50 flex h-[min(600px,calc(100vh-7rem))] w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-3xl border border-slate-200/90 shadow-2xl sm:right-6 sm:bottom-22 sm:w-[410px] dark:border-white/15"
        >
          {/* Header */}
          <div className="flex items-center justify-between gap-2 border-b border-slate-200/80 bg-white/80 px-3.5 py-3 dark:border-white/10 dark:bg-[#071425]/85">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#0A2239] to-[#088395] text-white shadow-xs dark:from-[#088395] dark:to-cyan-400 dark:text-[#050C16]">
                <Sparkles className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <h2 className="truncate font-display text-sm font-bold text-[#0A2239] dark:text-white">
                    Eluntra AI
                  </h2>
                  <span
                    className="h-2 w-2 shrink-0 rounded-full bg-emerald-500"
                    title={
                      lastSource === 'ai-gateway'
                        ? 'Microservices connected'
                        : lastSource === 'gemini-direct'
                          ? 'Gemini Interactions live'
                          : 'Ready'
                    }
                  />
                </div>
                <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                  {interactionId ? 'Stateful session active' : 'Ask anything · launch any studio'}
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5">
              {/* Compact Model Selector */}
              <label className="relative inline-flex items-center">
                <span className="sr-only">Select Gemini model</span>
                <Cpu
                  className="pointer-events-none absolute left-2 h-3 w-3 text-[#088395] dark:text-cyan-400"
                  aria-hidden="true"
                />
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  disabled={isSending}
                  className="h-7 cursor-pointer appearance-none rounded-full border border-slate-200/90 bg-white/90 pr-5 pl-6 text-[11px] font-semibold text-[#0A2239] transition-colors hover:border-[#088395] focus:border-[#088395] disabled:opacity-60 dark:border-white/15 dark:bg-white/[0.08] dark:text-white dark:hover:border-cyan-400/60"
                >
                  {MODEL_OPTIONS.map((opt) => (
                    <option
                      key={opt.id}
                      value={opt.id}
                      className="bg-white text-slate-900 dark:bg-[#0A1525] dark:text-slate-100"
                    >
                      {opt.label}
                    </option>
                  ))}
                </select>
              </label>

              {/* New Chat Reset */}
              <button
                type="button"
                onClick={handleNewChat}
                title="New Chat"
                aria-label="Start a new chat"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-600 transition-colors hover:border-[#088395] hover:text-[#0A2239] dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-cyan-400/60 dark:hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              </button>

              {/* Close Button */}
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Close chat (Esc)"
                aria-label="Close Eluntra AI Chat"
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full border border-slate-200/90 bg-white/80 text-slate-600 transition-colors hover:border-rose-400/70 hover:text-rose-600 dark:border-white/15 dark:bg-white/[0.06] dark:text-slate-300 dark:hover:border-rose-400/60 dark:hover:text-rose-300"
              >
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable Message Viewport */}
          <div className="flex-1 overflow-y-auto px-3.5 py-4">
            {messages.length === 0 ? (
              <div className="flex h-full flex-col items-center justify-center text-center">
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-[#088395]/20 bg-[#088395]/8 px-3 py-1 text-[11px] font-semibold text-[#088395] dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                  <span>Gemini 4 Interactions API</span>
                </div>
                <h3 className="font-display text-base font-bold text-[#0A2239] dark:text-white">
                  How can Eluntra help today?
                </h3>
                <p className="mt-1.5 max-w-[300px] text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  Compress PDFs, merge documents, shrink videos, draft slides, or attach files for instant routing.
                </p>

                {/* Starter Prompt Chips */}
                <div className="mt-4 flex w-full flex-col gap-2">
                  {STARTER_PROMPTS.map((prompt) => (
                    <button
                      key={prompt.text}
                      type="button"
                      onClick={() => void sendMessage(prompt.text)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-slate-200/90 bg-white/85 px-3 py-2 text-left text-xs font-medium text-[#0A2239] shadow-xs transition-all hover:border-[#088395] hover:bg-white dark:border-white/12 dark:bg-white/[0.06] dark:text-slate-100 dark:hover:border-cyan-400/60 dark:hover:bg-white/[0.1]"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span className="shrink-0 rounded-full bg-[#088395]/10 px-2 py-0.5 text-[10px] font-bold tracking-wide text-[#088395] uppercase dark:bg-cyan-400/15 dark:text-cyan-300">
                          {prompt.tag}
                        </span>
                        <span className="truncate">{prompt.text}</span>
                      </span>
                      <ArrowUpRight
                        className="h-3.5 w-3.5 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#088395] dark:group-hover:text-cyan-300"
                        aria-hidden="true"
                      />
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex flex-col gap-3.5">
                {messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  return (
                    <div
                      key={msg.id}
                      className={`flex gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
                    >
                      <div
                        className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                          isUser
                            ? 'border-[#0A2239]/20 bg-[#0A2239] text-white dark:border-cyan-400/30 dark:bg-cyan-400 dark:text-[#050C16]'
                            : 'border-[#088395]/25 bg-gradient-to-br from-[#088395]/15 to-cyan-400/15 text-[#088395] dark:border-cyan-400/25 dark:text-cyan-300'
                        }`}
                      >
                        {isUser ? (
                          <User className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Bot className="h-3 w-3" aria-hidden="true" />
                        )}
                      </div>

                      <div className={`flex max-w-[84%] flex-col gap-2 ${isUser ? 'items-end' : 'items-start'}`}>
                        <div
                          className={`rounded-2xl px-3 py-2 shadow-xs ${
                            isUser
                              ? 'rounded-tr-sm bg-[#0A2239] text-white dark:bg-[#088395] dark:text-white'
                              : msg.isError
                                ? 'rounded-tl-sm border border-rose-300/70 bg-rose-50/90 text-rose-800 dark:border-rose-500/30 dark:bg-rose-950/40 dark:text-rose-200'
                                : 'rounded-tl-sm border border-slate-200/90 bg-white/95 text-slate-800 dark:border-white/12 dark:bg-white/[0.07] dark:text-slate-100'
                          }`}
                        >
                          {msg.attachments && msg.attachments.length > 0 && (
                            <div className="mb-1.5 flex flex-wrap gap-1">
                              {msg.attachments.map((file, idx) => {
                                const Icon = getAttachmentIcon(file.type, file.name);
                                return (
                                  <span
                                    key={`${file.name}-${idx}`}
                                    className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[10px] font-medium text-white/95"
                                  >
                                    <Icon className="h-2.5 w-2.5 shrink-0" aria-hidden="true" />
                                    <span className="max-w-[120px] truncate">{file.name}</span>
                                    <span className="opacity-75">({formatBytes(file.size)})</span>
                                  </span>
                                );
                              })}
                            </div>
                          )}

                          {isUser ? (
                            <p className="whitespace-pre-wrap text-[13px] leading-relaxed">{msg.content}</p>
                          ) : (
                            <div>{renderFormattedText(msg.content)}</div>
                          )}

                          {msg.note && (
                            <p className="mt-1.5 border-t border-slate-200/70 pt-1.5 text-[10px] text-slate-500 dark:border-white/10 dark:text-slate-400">
                              {msg.note}
                            </p>
                          )}
                        </div>

                        {/* Action / Job Result Cards */}
                        {!isUser && msg.actions && msg.actions.length > 0 && (
                          <div className="flex w-full flex-col gap-2">
                            {msg.actions.map((action, idx) => {
                              const statusStyle = getActionStatusStyle(action.status);
                              return (
                                <div
                                  key={`${action.tool}-${idx}`}
                                  className="rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-xs transition-all hover:border-[#088395]/60 dark:border-white/12 dark:bg-[#0A1728]/90 dark:hover:border-cyan-400/50"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="rounded bg-[#0A2239]/8 px-1.5 py-0.5 text-[9px] font-bold tracking-wider text-[#0A2239] uppercase dark:bg-cyan-400/12 dark:text-cyan-300">
                                      {action.service}
                                    </span>
                                    <span
                                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-semibold ${statusStyle.pill}`}
                                    >
                                      <span className={`h-1.5 w-1.5 rounded-full ${statusStyle.dot}`} />
                                      {statusStyle.label}
                                    </span>
                                  </div>

                                  <p className="mt-1.5 font-display text-xs font-bold text-[#0A2239] dark:text-white">
                                    {action.label}
                                  </p>
                                  <p className="mt-0.5 text-[11px] leading-relaxed text-slate-600 dark:text-slate-300">
                                    {action.summary}
                                  </p>
                                  {action.jobId && (
                                    <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                                      Job: <code className="text-[#088395] dark:text-cyan-300">{action.jobId}</code>
                                    </p>
                                  )}

                                  <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 dark:border-white/8">
                                    <span className="inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 dark:text-slate-400">
                                      <CheckCircle2 className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                                      <span>{action.route}</span>
                                    </span>
                                    <Link
                                      href={action.route}
                                      onClick={() => setIsOpen(false)}
                                      className="inline-flex items-center gap-1 rounded-full bg-[#0A2239] px-2.5 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-[#088395] dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300"
                                    >
                                      <span>Open</span>
                                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                                    </Link>
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        )}

                        <div className="flex items-center gap-1.5 px-1 text-[10px] text-slate-400 dark:text-slate-500">
                          <Clock className="h-2.5 w-2.5" aria-hidden="true" />
                          <span>{msg.timestamp}</span>
                          {!isUser && msg.model && (
                            <span className="rounded-full bg-slate-200/70 px-1.5 py-0.2 text-[9px] font-medium text-slate-600 dark:bg-white/8 dark:text-slate-300">
                              {msg.model}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}

                {isSending && (
                  <div className="flex items-start gap-2">
                    <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#088395]/25 bg-gradient-to-br from-[#088395]/15 to-cyan-400/15 text-[#088395] dark:border-cyan-400/25 dark:text-cyan-300">
                      <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
                    </div>
                    <div className="rounded-2xl rounded-tl-sm border border-slate-200/90 bg-white/95 px-3 py-2 text-xs font-medium text-slate-600 dark:border-white/12 dark:bg-white/[0.07] dark:text-slate-300">
                      Thinking with {model}...
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          {/* Compact Input Bar & File Attachments */}
          <div className="border-t border-slate-200/80 bg-white/85 p-2.5 dark:border-white/10 dark:bg-[#061120]/90">
            {attachments.length > 0 && (
              <div className="mb-2 flex flex-wrap gap-1.5">
                {attachments.map((file, idx) => {
                  const Icon = getAttachmentIcon(file.type, file.name);
                  return (
                    <div
                      key={`${file.name}-${idx}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#088395]/25 bg-[#088395]/8 py-0.5 pr-1.5 pl-2.5 text-[11px] font-medium text-[#0A2239] dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-100"
                    >
                      <Icon className="h-3 w-3 text-[#088395] dark:text-cyan-300" aria-hidden="true" />
                      <span className="max-w-[130px] truncate">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeAttachment(idx)}
                        aria-label={`Remove ${file.name}`}
                        className="inline-flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full text-slate-500 hover:bg-slate-900/10 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-white/15 dark:hover:text-white"
                      >
                        <X className="h-2.5 w-2.5" aria-hidden="true" />
                      </button>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="flex items-end gap-1.5 rounded-2xl border border-slate-200/95 bg-white p-1.5 shadow-xs focus-within:border-[#088395] focus-within:ring-2 focus-within:ring-[#088395]/15 dark:border-white/15 dark:bg-white/[0.05] dark:focus-within:border-cyan-400/70 dark:focus-within:ring-cyan-400/15">
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept=".pdf,.png,.jpg,.jpeg,.webp,.gif,.mp4,.mov,.webm,.docx,.doc,.pptx,.txt"
                onChange={handleFileSelect}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                title="Attach PDF, image, video, or DOCX"
                aria-label="Attach files"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-[#088395] dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-cyan-300"
              >
                <Paperclip className="h-4 w-4" aria-hidden="true" />
              </button>

              <textarea
                ref={textareaRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Ask Eluntra AI anything..."
                className="max-h-28 min-h-[32px] flex-1 resize-none bg-transparent py-1.5 text-[13px] text-slate-900 placeholder:text-slate-400 focus:outline-none dark:text-white dark:placeholder:text-slate-500"
              />

              <button
                type="button"
                onClick={() => void sendMessage()}
                disabled={isSending || !input.trim()}
                aria-label="Send message"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-xl bg-[#0A2239] text-white shadow-xs transition-all hover:bg-[#088395] active:scale-95 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300"
              >
                {isSending ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                ) : (
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Bottom-Right Launcher Pill */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Close Eluntra AI Chat' : 'Open Eluntra AI Chat'}
        className="group fixed right-5 bottom-5 z-50 inline-flex cursor-pointer items-center gap-2.5 overflow-hidden rounded-full border border-[#088395]/40 bg-gradient-to-r from-[#0A2239] via-[#0D324D] to-[#088395] px-4 py-3 text-sm font-semibold text-white shadow-[0_14px_34px_-8px_rgba(8,131,149,0.6)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)] hover:-translate-y-0.5 hover:border-cyan-300/80 hover:shadow-[0_18px_38px_-6px_rgba(34,211,238,0.45)] active:scale-95 sm:right-6 sm:bottom-6 dark:border-cyan-400/45 dark:from-[#088395] dark:via-[#0EA5B7] dark:to-cyan-400 dark:text-[#050C16]"
      >
        <span
          aria-hidden="true"
          className="animate-pill-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
        />
        <span className="relative flex h-5 w-5 items-center justify-center">
          <MessageSquare
            className={`absolute h-4.5 w-4.5 transition-all duration-200 ${
              isOpen ? 'scale-0 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'
            }`}
            aria-hidden="true"
          />
          <X
            className={`absolute h-4.5 w-4.5 transition-all duration-200 ${
              isOpen ? 'scale-100 rotate-0 opacity-100' : 'scale-0 -rotate-90 opacity-0'
            }`}
            aria-hidden="true"
          />
        </span>
        <span className="relative z-10 whitespace-nowrap">
          {isOpen ? 'Close Chat' : 'AI Chat'}
        </span>
        {!isOpen && (
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-75 dark:bg-[#050C16]/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300 dark:bg-[#050C16]" />
          </span>
        )}
      </button>
    </>
  );
}

export default EluntraChatWidget;
