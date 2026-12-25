import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenAI } from '@google/genai';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 60;

const MAX_FILE_BYTES = 25 * 1024 * 1024; // 25 MB
const TRANSCRIBE_MODEL = 'gemini-4-hydrogen';

export type TranscribeMode = 'meeting-notes' | 'transcript' | 'lecture';

export interface TranscribeResponsePayload {
  title: string;
  summary: string;
  keyPoints: string[];
  actionItems: string[];
  transcript: string;
  model: string;
}

const EXTENSION_MIME_MAP: Record<string, string> = {
  mp3: 'audio/mpeg',
  wav: 'audio/wav',
  m4a: 'audio/mp4',
  aac: 'audio/aac',
  ogg: 'audio/ogg',
  oga: 'audio/ogg',
  flac: 'audio/flac',
  opus: 'audio/opus',
  weba: 'audio/webm',
  mp4: 'video/mp4',
  mov: 'video/quicktime',
  webm: 'video/webm',
  mkv: 'video/x-matroska',
  avi: 'video/x-msvideo',
};

function resolveMediaMime(file: File): string | null {
  const rawType = (file.type || '').trim().toLowerCase();
  if (rawType.startsWith('audio/') || rawType.startsWith('video/')) {
    return rawType;
  }

  const ext = file.name.split('.').pop()?.toLowerCase() || '';
  return EXTENSION_MIME_MAP[ext] ?? null;
}

function normalizeMode(raw: unknown): TranscribeMode {
  if (raw === 'transcript' || raw === 'lecture' || raw === 'meeting-notes') {
    return raw;
  }
  return 'meeting-notes';
}

function buildInstructionForMode(mode: TranscribeMode, fileName: string): string {
  const modeGuidance: Record<TranscribeMode, string> = {
    'meeting-notes':
      'Focus on executive meeting notes: capture decisions, key discussion points, clear owners/action items, and a clean readable transcript.',
    transcript:
      'Focus on an accurate, well-punctuated, clean verbatim transcript with speaker turns if distinguishable, plus a brief summary and key takeaways.',
    lecture:
      'Focus on structured study/lecture notes: capture core concepts, definitions, important takeaways, recommended follow-up study actions, and a clean transcript.',
  };

  return [
    `Analyze the attached media file ("${fileName}") and produce structured notes and a full transcript.`,
    modeGuidance[mode],
    'Return ONLY a valid JSON object matching this exact structure:',
    '{',
    '  "title": "Concise descriptive title for the recording",',
    '  "summary": "2-4 sentence executive summary",',
    '  "keyPoints": ["Concise key point 1", "Concise key point 2"],',
    '  "actionItems": ["Actionable next step 1", "Actionable next step 2"],',
    '  "transcript": "Full clean transcript of the spoken audio"',
    '}',
  ].join('\n');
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

function parseJsonPayload(raw: string): Record<string, unknown> | null {
  if (!raw.trim()) return null;
  const cleaned = raw
    .trim()
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/, '');
  try {
    const parsed = JSON.parse(cleaned);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    const firstBrace = cleaned.indexOf('{');
    const lastBrace = cleaned.lastIndexOf('}');
    if (firstBrace >= 0 && lastBrace > firstBrace) {
      try {
        const sliced = JSON.parse(cleaned.slice(firstBrace, lastBrace + 1));
        return sliced && typeof sliced === 'object' ? (sliced as Record<string, unknown>) : null;
      } catch {
        return null;
      }
    }
    return null;
  }
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .map((item) => (typeof item === 'string' ? item.trim() : String(item ?? '').trim()))
    .filter(Boolean);
}

export async function POST(request: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      { error: 'GEMINI_API_KEY is not configured on the server.' },
      { status: 503 },
    );
  }

  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: 'Invalid multipart/form-data request.' },
      { status: 400 },
    );
  }

  const fileEntry = formData.get('file');
  if (!(fileEntry instanceof File)) {
    return NextResponse.json(
      { error: 'Missing audio or video file in form field "file".' },
      { status: 400 },
    );
  }

  if (fileEntry.size === 0) {
    return NextResponse.json({ error: 'Uploaded file is empty.' }, { status: 400 });
  }

  if (fileEntry.size > MAX_FILE_BYTES) {
    return NextResponse.json(
      { error: 'File exceeds the 25 MB maximum upload limit.' },
      { status: 413 },
    );
  }

  const mimeType = resolveMediaMime(fileEntry);
  if (!mimeType) {
    return NextResponse.json(
      {
        error:
          'Unsupported file format. Please upload an audio or video file (MP3, WAV, M4A, OGG, FLAC, MP4, MOV, WebM).',
      },
      { status: 400 },
    );
  }

  const mode = normalizeMode(formData.get('mode'));
  const mediaPartType = mimeType.startsWith('video/') ? 'video' : 'audio';

  try {
    const arrayBuffer = await fileEntry.arrayBuffer();
    const base64Data = Buffer.from(arrayBuffer).toString('base64');

    const ai = new GoogleGenAI({ apiKey });

    const responseSchema = {
      type: 'object',
      properties: {
        title: { type: 'string' },
        summary: { type: 'string' },
        keyPoints: { type: 'array', items: { type: 'string' } },
        actionItems: { type: 'array', items: { type: 'string' } },
        transcript: { type: 'string' },
      },
      required: ['title', 'summary', 'keyPoints', 'actionItems', 'transcript'],
    };

    const interaction = await (ai.interactions as any).create({
      model: TRANSCRIBE_MODEL,
      system_instruction:
        'You are Eluntra Audio Intelligence. Transcribe and summarize audio/video recordings accurately and return strict JSON matching the requested schema.',
      input: [
        { type: 'text', text: buildInstructionForMode(mode, fileEntry.name) },
        { type: mediaPartType, data: base64Data, mime_type: mimeType },
      ],
      response_format: responseSchema,
      store: false,
    });

    const rawText = extractOutputText(interaction);
    const parsed = parseJsonPayload(rawText);

    const fallbackTitle = fileEntry.name.replace(/\.[^.]+$/, '') || 'Audio Notes';
    const payload: TranscribeResponsePayload = {
      title:
        typeof parsed?.title === 'string' && parsed.title.trim()
          ? parsed.title.trim()
          : fallbackTitle,
      summary:
        typeof parsed?.summary === 'string' && parsed.summary.trim()
          ? parsed.summary.trim()
          : 'Summary generated from your uploaded recording.',
      keyPoints: toStringArray(parsed?.keyPoints),
      actionItems: toStringArray(parsed?.actionItems),
      transcript:
        typeof parsed?.transcript === 'string' && parsed.transcript.trim()
          ? parsed.transcript.trim()
          : rawText || 'No spoken content detected in the recording.',
      model: TRANSCRIBE_MODEL,
    };

    return NextResponse.json(payload, { status: 200 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Audio transcription failed.';
    return NextResponse.json(
      { error: `Failed to transcribe media: ${message}` },
      { status: 500 },
    );
  }
}
