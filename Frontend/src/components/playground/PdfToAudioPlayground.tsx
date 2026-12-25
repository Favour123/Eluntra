'use client';

import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Headphones,
  Loader2,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Sparkles,
  Square,
  Upload,
  Volume2,
} from 'lucide-react';
import { downloadBlob, formatBytes } from '@/lib/processors/mediaProcessors';

type PodcastStyle = 'briefing' | 'podcast';

interface PdfToAudioResponse {
  title: string;
  style: PodcastStyle;
  script: string;
  audioBase64: string | null;
  mimeType: string | null;
  ttsSource: string;
}

async function extractTextFromPdf(file: File): Promise<{ text: string; pageCount: number; extractedPages: number }> {
  const pdfjs = await import('pdfjs-dist');
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

  const arrayBuffer = await file.arrayBuffer();
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(arrayBuffer) });
  const pdf = await loadingTask.promise;

  try {
    const maxPages = Math.min(pdf.numPages, 20);
    const pageTexts: string[] = [];

    for (let i = 1; i <= maxPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      const strings = content.items
        .map((item) => ('str' in item && typeof item.str === 'string' ? item.str : ''))
        .filter(Boolean);
      if (strings.length > 0) {
        pageTexts.push(strings.join(' '));
      }
      page.cleanup();
    }

    return {
      text: pageTexts.join('\n\n').trim(),
      pageCount: pdf.numPages,
      extractedPages: maxPages,
    };
  } finally {
    await loadingTask.destroy();
  }
}

function base64ToBlob(base64: string, mimeType: string): Blob {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new Blob([bytes], { type: mimeType });
}

export function PdfToAudioPlayground() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [dragging, setDragging] = useState(false);
  const [extracting, setExtracting] = useState(false);
  const [extractedText, setExtractedText] = useState('');
  const [pageInfo, setPageInfo] = useState<{ total: number; extracted: number } | null>(null);
  const [style, setStyle] = useState<PodcastStyle>('podcast');

  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<PdfToAudioResponse | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [copied, setCopied] = useState(false);

  // Browser SpeechSynthesis fallback player state
  const [speechState, setSpeechState] = useState<'idle' | 'playing' | 'paused'>('idle');
  const [speechRate, setSpeechRate] = useState(1.0);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [audioUrl]);

  async function handleSelectPdf(incoming: File | null) {
    if (!incoming) return;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }

    setFile(incoming);
    setResult(null);
    setAudioUrl(null);
    setAudioBlob(null);
    setSpeechState('idle');
    setError(null);
    setExtracting(true);

    try {
      const { text, pageCount, extractedPages } = await extractTextFromPdf(incoming);
      if (!text) {
        throw new Error(
          'No selectable text found in this PDF. Try a text-based PDF (scanned image-only PDFs require OCR).'
        );
      }
      setExtractedText(text);
      setPageInfo({ total: pageCount, extracted: extractedPages });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to extract text from PDF.');
      setExtractedText('');
      setPageInfo(null);
    } finally {
      setExtracting(false);
    }
  }

  async function handleGenerateAudio() {
    if (!file || !extractedText.trim() || generating) return;
    setGenerating(true);
    setError(null);
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setAudioUrl(null);
    setAudioBlob(null);
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setSpeechState('idle');
    }

    try {
      const docTitle = file.name.replace(/\.pdf$/i, '');
      const res = await fetch('/api/v1/audio/pdf-to-audio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: docTitle,
          text: extractedText.slice(0, 32_000),
          style,
        }),
      });

      const data = (await res.json()) as Partial<PdfToAudioResponse> & { error?: string };
      if (!res.ok || data.error) {
        throw new Error(data.error || `Failed to generate audio (HTTP ${res.status}).`);
      }

      const nextResult: PdfToAudioResponse = {
        title: data.title || docTitle,
        style: data.style === 'briefing' ? 'briefing' : 'podcast',
        script: data.script || '',
        audioBase64: data.audioBase64 ?? null,
        mimeType: data.mimeType ?? null,
        ttsSource: data.ttsSource || 'browser-fallback',
      };
      setResult(nextResult);

      if (nextResult.audioBase64) {
        const mime = nextResult.mimeType || 'audio/wav';
        const blob = base64ToBlob(nextResult.audioBase64, mime);
        setAudioBlob(blob);
        setAudioUrl(URL.createObjectURL(blob));
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to generate audio briefing.');
    } finally {
      setGenerating(false);
    }
  }

  function handleSpeechPlayPause() {
    if (!result?.script || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }
    const synth = window.speechSynthesis;
    if (speechState === 'playing') {
      synth.pause();
      setSpeechState('paused');
      return;
    }
    if (speechState === 'paused') {
      synth.resume();
      setSpeechState('playing');
      return;
    }

    synth.cancel();
    const utterance = new SpeechSynthesisUtterance(result.script);
    utterance.rate = speechRate;
    utterance.onend = () => setSpeechState('idle');
    utterance.onerror = () => setSpeechState('idle');
    synth.speak(utterance);
    setSpeechState('playing');
  }

  function handleSpeechStop() {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setSpeechState('idle');
  }

  function handleDownloadAudio() {
    if (!audioBlob || !result) return;
    const safeName = (result.title || 'eluntra-podcast')
      .replace(/[^a-z0-9-_]+/gi, '-')
      .toLowerCase();
    const ext = result.mimeType?.includes('mpeg') ? 'mp3' : 'wav';
    downloadBlob(audioBlob, `${safeName}.${ext}`);
  }

  async function handleCopyScript() {
    if (!result?.script) return;
    try {
      await navigator.clipboard.writeText(result.script);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  }

  function handleReset() {
    handleSpeechStop();
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    setFile(null);
    setExtractedText('');
    setPageInfo(null);
    setResult(null);
    setAudioUrl(null);
    setAudioBlob(null);
    setError(null);
  }

  return (
    <section className="eluntra-dot-grid flex flex-1 flex-col border-t border-slate-200/80 px-4 py-8 sm:px-8 dark:border-white/10">
      <div className="mx-auto flex w-full max-w-[980px] flex-1 flex-col gap-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-[#088395]/10 px-3 py-1 text-xs font-semibold text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
              <Headphones className="h-3.5 w-3.5" />
              <span>AI Podcast &amp; Audio Briefing</span>
            </div>
            <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A2239] sm:text-3xl dark:text-white">
              PDF to Audio Podcast &amp; Briefing
            </h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              Turn any PDF report, paper, or textbook chapter into a spoken executive briefing or engaging 2-speaker podcast.
            </p>
          </div>
          {(file || result) && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>New PDF</span>
            </button>
          )}
        </div>

        {/* Upload & Configuration Card */}
        <div className="glass-prism rounded-3xl border border-slate-200/90 p-5 sm:p-6 dark:border-white/12">
          <input
            ref={fileInputRef}
            type="file"
            accept=".pdf,application/pdf"
            onChange={(e) => void handleSelectPdf(e.target.files?.[0] ?? null)}
            className="hidden"
          />

          {!file ? (
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                void handleSelectPdf(e.dataTransfer.files?.[0] ?? null);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-12 text-center transition-all ${
                dragging
                  ? 'border-[#088395] bg-[#088395]/8 dark:border-cyan-400 dark:bg-cyan-400/10'
                  : 'border-slate-300/90 bg-white/70 hover:border-[#088395] dark:border-white/15 dark:bg-white/[0.03] dark:hover:border-cyan-400/60'
              }`}
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#088395]/12 text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
                <Upload className="h-6 w-6" />
              </span>
              <p className="mt-4 font-display text-base font-bold text-[#0A2239] dark:text-white">
                Drop a PDF document here, or click to browse
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Extracts up to the first 20 pages locally in your browser before generating audio
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-white/12 dark:bg-white/[0.05]">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400">
                    <FileText className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#0A2239] dark:text-white">
                      {file.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatBytes(file.size)}
                      {extracting
                        ? ' · Extracting text...'
                        : pageInfo
                          ? ` · Extracted ${pageInfo.extracted} of ${pageInfo.total} pages (${extractedText.length.toLocaleString()} chars)`
                          : ''}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="cursor-pointer rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 hover:border-[#088395] hover:text-[#0A2239] dark:border-white/15 dark:text-slate-300 dark:hover:text-white"
                >
                  Change PDF
                </button>
              </div>

              {/* Audio Format Style */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => setStyle('briefing')}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                    style === 'briefing'
                      ? 'border-[#088395] bg-[#088395]/10 dark:border-cyan-400 dark:bg-cyan-400/12'
                      : 'border-slate-200/90 bg-white/75 hover:border-slate-300 dark:border-white/12 dark:bg-white/[0.04]'
                  }`}
                >
                  <Volume2 className="mt-0.5 h-5 w-5 shrink-0 text-[#088395] dark:text-cyan-300" />
                  <div>
                    <p className="text-sm font-bold text-[#0A2239] dark:text-white">
                      Solo Audio Briefing
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Crisp single-narrator executive summary for quick listening.
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setStyle('podcast')}
                  className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 text-left transition-all ${
                    style === 'podcast'
                      ? 'border-[#088395] bg-[#088395]/10 dark:border-cyan-400 dark:bg-cyan-400/12'
                      : 'border-slate-200/90 bg-white/75 hover:border-slate-300 dark:border-white/12 dark:bg-white/[0.04]'
                  }`}
                >
                  <Radio className="mt-0.5 h-5 w-5 shrink-0 text-[#088395] dark:text-cyan-300" />
                  <div>
                    <p className="text-sm font-bold text-[#0A2239] dark:text-white">
                      2-Speaker Podcast
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                      Engaging Host A &amp; Host B conversation breaking down the key ideas.
                    </p>
                  </div>
                </button>
              </div>

              <button
                type="button"
                disabled={extracting || generating || !extractedText.trim()}
                onClick={() => void handleGenerateAudio()}
                className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0A2239] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#088395] disabled:opacity-50 dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300"
              >
                {generating ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Crafting script &amp; synthesizing audio...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>
                      Generate {style === 'podcast' ? '2-Speaker Podcast' : 'Audio Briefing'}
                    </span>
                  </>
                )}
              </button>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
              {error}
            </div>
          )}
        </div>

        {/* Audio Player + Script Output */}
        {result && (
          <div className="glass-prism space-y-5 rounded-3xl border border-slate-200/90 p-5 sm:p-6 dark:border-white/12">
            {/* Player Bar */}
            <div className="rounded-2xl border border-[#088395]/25 bg-gradient-to-r from-[#0A2239] to-[#0D324D] p-5 text-white shadow-md dark:border-cyan-400/25">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase text-cyan-200">
                    {result.ttsSource === 'browser-fallback'
                      ? 'Instant Browser Voice'
                      : result.ttsSource}
                  </span>
                  <h2 className="mt-1.5 font-display text-lg font-bold">{result.title}</h2>
                </div>

                {audioUrl && (
                  <button
                    type="button"
                    onClick={handleDownloadAudio}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-xs font-bold text-[#050C16] transition-colors hover:bg-cyan-300"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download Audio (.wav)</span>
                  </button>
                )}
              </div>

              {audioUrl ? (
                <audio controls src={audioUrl} className="mt-4 h-10 w-full" />
              ) : (
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleSpeechPlayPause}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-cyan-400 px-4 py-2 text-xs font-bold text-[#050C16] transition-colors hover:bg-cyan-300"
                  >
                    {speechState === 'playing' ? (
                      <>
                        <Pause className="h-3.5 w-3.5" />
                        <span>Pause</span>
                      </>
                    ) : (
                      <>
                        <Play className="h-3.5 w-3.5" />
                        <span>{speechState === 'paused' ? 'Resume' : 'Play Audio'}</span>
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={handleSpeechStop}
                    disabled={speechState === 'idle'}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/10 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-white/20 disabled:opacity-40"
                  >
                    <Square className="h-3 w-3" />
                    <span>Stop</span>
                  </button>

                  <select
                    aria-label="Playback speed"
                    value={speechRate}
                    onChange={(e) => setSpeechRate(Number(e.target.value))}
                    className="ml-auto cursor-pointer rounded-full border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white outline-none"
                  >
                    <option value={0.9} className="text-slate-900">0.9x Speed</option>
                    <option value={1} className="text-slate-900">1.0x Speed</option>
                    <option value={1.15} className="text-slate-900">1.15x Speed</option>
                    <option value={1.3} className="text-slate-900">1.3x Speed</option>
                  </select>
                </div>
              )}
            </div>

            {/* Spoken Script */}
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-bold tracking-wider text-[#088395] uppercase dark:text-cyan-400">
                  Generated Spoken Script
                </h3>
                <button
                  type="button"
                  onClick={() => void handleCopyScript()}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 hover:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-500" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy Script</span>
                    </>
                  )}
                </button>
              </div>

              <div className="mt-3 max-h-[380px] space-y-2.5 overflow-y-auto rounded-2xl border border-slate-200/80 bg-white/85 p-4 text-sm leading-relaxed text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
                {result.script.split(/\n+/).map((line, idx) => {
                  const hostMatch = line.match(/^(Host [AB]|Speaker [12]|Narrator):(.*)$/i);
                  if (hostMatch) {
                    return (
                      <p key={idx}>
                        <span className="mr-1.5 rounded-md bg-[#088395]/12 px-1.5 py-0.5 text-xs font-bold text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
                          {hostMatch[1]}:
                        </span>
                        <span>{hostMatch[2]}</span>
                      </p>
                    );
                  }
                  return <p key={idx}>{line}</p>;
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
