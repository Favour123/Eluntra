import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const SCRIPT_MODEL = 'gemini-4-hydrogen';
const TTS_MODEL = 'gemini-3.8-flash-tts';
const MAX_SOURCE_CHARS = 40_000;

export type PdfAudioStyle = 'briefing' | 'podcast';

export interface PdfToAudioRequestBody {
  title?: string;
  text?: string;
  style?: PdfAudioStyle;
  voice?: string;
}

export interface PdfToAudioResponsePayload {
  title: string;
  style: PdfAudioStyle;
  script: string;
  audioBase64: string | null;
  mimeType: string | null;
  ttsSource: 'gemini-3.8-flash-tts' | 'browser-fallback';
}

function normalizeStyle(style: unknown): PdfAudioStyle {
  return style === 'podcast' ? 'podcast' : 'briefing';
}

function cleanSpokenScript(raw: string): string {
  return raw
    .replace(/^```[\w-]*\s*/i, '')
    .replace(/\s*```$/, '')
    .replace(/\*\*(.*?)\*\*/g, '$1')
    .replace(/^#+\s+/gm, '')
    .trim();
}

function extractOutputText(interaction: unknown): string {
  const obj = interaction as Record<string, unknown> | null;
  if (!obj) return '';
  if (typeof obj.output_text === 'string' && obj.output_text.trim()) {
    return obj.output_text;
  }
  const steps = Array.isArray(obj.steps) ? obj.steps : [];
  const chunks: string[] = [];
  for (const step of steps) {
    const s = step as Record<string, unknown>;
    if (s?.type === 'model_output' && Array.isArray(s.content)) {
      for (const item of s.content) {
        const part = item as Record<string, unknown>;
        if (part?.type === 'text' && typeof part.text === 'string') {
          chunks.push(part.text);
        }
      }
    } else if (s?.type === 'text' && typeof s.text === 'string') {
      chunks.push(s.text);
    }
  }
  return chunks.join('').trim();
}

function extractOutputAudio(interaction: unknown): { data: string; mimeType: string } | null {
  const obj = interaction as Record<string, unknown> | null;
  if (!obj) return null;

  const direct = obj.output_audio as Record<string, unknown> | undefined;
  if (direct && typeof direct.data === 'string' && direct.data.length > 0) {
    return {
      data: direct.data,
      mimeType: typeof direct.mime_type === 'string' && direct.mime_type ? direct.mime_type : 'audio/wav',
    };
  }

  const steps = Array.isArray(obj.steps) ? obj.steps : [];
  for (let i = steps.length - 1; i >= 0; i--) {
    const step = steps[i] as Record<string, unknown>;
    if (step?.type === 'model_output' && Array.isArray(step.content)) {
      for (const item of step.content) {
        const part = item as Record<string, unknown>;
        if (part?.type === 'audio' && typeof part.data === 'string' && part.data.length > 0) {
          return {
            data: part.data,
            mimeType: typeof part.mime_type === 'string' && part.mime_type ? part.mime_type : 'audio/wav',
          };
        }
      }
    }
  }

  return null;
}

function buildLocalExtractiveScript(title: string, text: string, style: PdfAudioStyle): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  const sentences = normalized
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 20);

  const selected = sentences.slice(0, 8);
  const coreSnippet =
    selected.length > 0
      ? selected.join(' ')
      : normalized.slice(0, 1200);

  if (style === 'podcast') {
    const firstHalf = selected.slice(0, Math.ceil(selected.length / 2)).join(' ') || coreSnippet;
    const secondHalf =
      selected.slice(Math.ceil(selected.length / 2)).join(' ') ||
      'It ties together the core themes and practical next steps from the document.';

    return [
      `Host A: Welcome back to Eluntra Audio Briefings. Today we are unpacking "${title}".`,
      `Host B: Right off the bat, there is a lot of useful material here. Here is the main takeaway from the opening section: ${firstHalf}`,
      `Host A: That sets the stage really clearly. What stood out to you as we move further into the document?`,
      `Host B: The next key part builds directly on that: ${secondHalf}`,
      `Host A: Great summary. For anyone reviewing "${title}" on the go, those are the essential highlights to keep in mind. Thanks for listening!`,
    ].join('\n\n');
  }

  return [
    `Welcome to your Eluntra Executive Audio Briefing for "${title}".`,
    `Here are the key highlights extracted from the document: ${coreSnippet}`,
    `That concludes your audio briefing for "${title}".`,
  ].join('\n\n');
}

function buildScriptPrompt(title: string, text: string, style: PdfAudioStyle): string {
  const truncated = text.slice(0, MAX_SOURCE_CHARS);

  if (style === 'podcast') {
    return [
      `Transform the following PDF document titled "${title}" into an engaging, natural 2-speaker podcast conversation between Host A and Host B.`,
      'Requirements:',
      '- Length: roughly 280 to 450 words.',
      '- Format every turn clearly as "Host A: ..." and "Host B: ...".',
      '- Write for spoken audio: conversational, clear, insightful, no markdown formatting, no bullet lists, no hashtags.',
      '- Cover the core thesis, most important facts/insights, and a crisp closing takeaway.',
      '',
      'Source document text:',
      truncated,
    ].join('\n');
  }

  return [
    `Transform the following PDF document titled "${title}" into a crisp, natural solo Executive Audio Briefing.`,
    'Requirements:',
    '- Length: roughly 250 to 420 words.',
    '- Write for spoken audio: smooth transitions, clear executive tone, no markdown formatting, no bullet symbols, no hashtags.',
    '- Open with a brief welcome naming the document, walk through the most important findings, and end with a concise takeaway.',
    '',
    'Source document text:',
    truncated,
  ].join('\n');
}

export async function POST(request: NextRequest) {
  let body: PdfToAudioRequestBody;
  try {
    body = (await request.json()) as PdfToAudioRequestBody;
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const rawText = typeof body.text === 'string' ? body.text.trim() : '';
  if (!rawText) {
    return NextResponse.json(
      { error: 'Missing extracted PDF text in field "text".' },
      { status: 400 },
    );
  }

  const title =
    typeof body.title === 'string' && body.title.trim()
      ? body.title.trim()
      : 'Document Audio Briefing';
  const style = normalizeStyle(body.style);
  const voice = typeof body.voice === 'string' && body.voice.trim() ? body.voice.trim() : undefined;

  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    const localScript = buildLocalExtractiveScript(title, rawText, style);
    const fallbackPayload: PdfToAudioResponsePayload = {
      title,
      style,
      script: localScript,
      audioBase64: null,
      mimeType: null,
      ttsSource: 'browser-fallback',
    };
    return NextResponse.json(fallbackPayload, { status: 200 });
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    // Step 1: Distill extracted PDF text into a natural spoken script with gemini-4-hydrogen
    const scriptInteraction = await (ai.interactions as any).create({
      model: SCRIPT_MODEL,
      system_instruction:
        'You are Eluntra Audio Studio, an expert scriptwriter who turns dense PDFs into clear, engaging spoken briefings and podcast dialogues.',
      input: buildScriptPrompt(title, rawText, style),
      store: false,
    });

    const script =
      cleanSpokenScript(extractOutputText(scriptInteraction)) ||
      buildLocalExtractiveScript(title, rawText, style);

    // Step 2: Synthesize natural speech via gemini-3.8-flash-tts (graceful browser fallback if unavailable)
    try {
      const ttsInput =
        voice && style === 'briefing'
          ? `Speak in a clear, warm ${voice} voice:\n\n${script}`
          : script;

      const ttsInteraction = await (ai.interactions as any).create({
        model: TTS_MODEL,
        input: ttsInput,
        response_modalities: ['audio'],
        store: false,
      });

      const audio = extractOutputAudio(ttsInteraction);
      if (audio) {
        const successPayload: PdfToAudioResponsePayload = {
          title,
          style,
          script,
          audioBase64: audio.data,
          mimeType: audio.mimeType || 'audio/wav',
          ttsSource: 'gemini-3.8-flash-tts',
        };
        return NextResponse.json(successPayload, { status: 200 });
      }
    } catch (ttsError) {
      console.warn(
        '[pdf-to-audio] gemini-3.8-flash-tts unavailable, returning browser-fallback:',
        ttsError instanceof Error ? ttsError.message : String(ttsError),
      );
    }

    const fallbackPayload: PdfToAudioResponsePayload = {
      title,
      style,
      script,
      audioBase64: null,
      mimeType: null,
      ttsSource: 'browser-fallback',
    };
    return NextResponse.json(fallbackPayload, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'PDF to audio generation failed.';
    return NextResponse.json(
      { error: `Failed to generate audio briefing: ${message}` },
      { status: 500 },
    );
  }
}
