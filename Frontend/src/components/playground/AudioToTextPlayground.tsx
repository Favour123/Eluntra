'use client';

import { useEffect, useRef, useState } from 'react';
import {
  AudioLines,
  Check,
  CheckCircle2,
  Copy,
  Download,
  FileSpreadsheet,
  FileText,
  ListChecks,
  Loader2,
  Mic,
  Presentation,
  RotateCcw,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { downloadBlob, formatBytes } from '@/lib/processors/mediaProcessors';
import {
  exportTextAsDocx,
  exportTextAsPdf,
  exportTextAsPptx,
} from '@/lib/processors/textExportProcessors';

type TranscribeMode = 'meeting-notes' | 'transcript' | 'lecture';

interface TranscribeResult {
  title: string;
  summary: string;
  keyPoints: string[];
  actionItems: string[];
  transcript: string;
  model?: string;
}

const MODE_OPTIONS: Array<{ value: TranscribeMode; label: string; desc: string }> = [
  {
    value: 'meeting-notes',
    label: 'Meeting Notes',
    desc: 'Executive summary, key decisions & action items',
  },
  {
    value: 'transcript',
    label: 'Clean Transcript',
    desc: 'Polished verbatim transcript with timestamps',
  },
  {
    value: 'lecture',
    label: 'Lecture Summary',
    desc: 'Study notes, key concepts & takeaways',
  },
];

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildExportHtml(result: TranscribeResult): string {
  const parts: string[] = [];
  if (result.summary.trim()) {
    parts.push(`<h2>Executive Summary</h2><p>${escapeHtml(result.summary.trim())}</p>`);
  }
  if (result.keyPoints.length > 0) {
    parts.push(
      `<h2>Key Points</h2><ul>${result.keyPoints
        .map((p) => `<li>${escapeHtml(p)}</li>`)
        .join('')}</ul>`
    );
  }
  if (result.actionItems.length > 0) {
    parts.push(
      `<h2>Action Items</h2><ul>${result.actionItems
        .map((item) => `<li>${escapeHtml(item)}</li>`)
        .join('')}</ul>`
    );
  }
  if (result.transcript.trim()) {
    parts.push(
      `<h2>Full Transcript</h2><p>${escapeHtml(result.transcript.trim()).replace(/\n+/g, '</p><p>')}</p>`
    );
  }
  return parts.join('');
}

export function AudioToTextPlayground() {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [file, setFile] = useState<File | null>(null);
  const [audioPreviewUrl, setAudioPreviewUrl] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const [mode, setMode] = useState<TranscribeMode>('meeting-notes');
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [result, setResult] = useState<TranscribeResult | null>(null);
  const [editableTitle, setEditableTitle] = useState('');
  const [activeTab, setActiveTab] = useState<'notes' | 'transcript'>('notes');
  const [copied, setCopied] = useState(false);

  const [exporting, setExporting] = useState<'pdf' | 'docx' | 'pptx' | null>(null);
  const [lastExport, setLastExport] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl);
    };
  }, [audioPreviewUrl]);

  useEffect(() => {
    if (!lastExport) return;
    const timer = window.setTimeout(() => setLastExport(null), 5000);
    return () => window.clearTimeout(timer);
  }, [lastExport]);

  function selectFile(incoming: File | null) {
    if (!incoming) return;
    if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl);
    setFile(incoming);
    setAudioPreviewUrl(
      incoming.type.startsWith('audio/') ? URL.createObjectURL(incoming) : null
    );
    setError(null);
    setResult(null);
  }

  async function handleTranscribe() {
    if (!file || processing) return;
    if (file.size > 25 * 1024 * 1024) {
      setError('File exceeds the 25 MB limit for AI transcription. Compress it first for faster results.');
      return;
    }

    setProcessing(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('file', file);
      formData.append('mode', mode);

      const res = await fetch('/api/v1/audio/transcribe', {
        method: 'POST',
        body: formData,
      });

      const data = (await res.json()) as Partial<TranscribeResult> & { error?: string };
      if (!res.ok || data.error) {
        throw new Error(data.error || `Transcription failed (HTTP ${res.status}).`);
      }

      const nextResult: TranscribeResult = {
        title: data.title || file.name.replace(/\.[^.]+$/, ''),
        summary: data.summary || '',
        keyPoints: Array.isArray(data.keyPoints) ? data.keyPoints : [],
        actionItems: Array.isArray(data.actionItems) ? data.actionItems : [],
        transcript: data.transcript || '',
        model: data.model,
      };
      setResult(nextResult);
      setEditableTitle(nextResult.title);
      setActiveTab(mode === 'transcript' ? 'transcript' : 'notes');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to transcribe audio.');
    } finally {
      setProcessing(false);
    }
  }

  async function handleCopy() {
    if (!result) return;
    const text =
      activeTab === 'transcript'
        ? result.transcript
        : [
            editableTitle || result.title,
            '',
            'Summary:',
            result.summary,
            '',
            ...(result.keyPoints.length > 0
              ? ['Key Points:', ...result.keyPoints.map((k) => `- ${k}`), '']
              : []),
            ...(result.actionItems.length > 0
              ? ['Action Items:', ...result.actionItems.map((a) => `- [ ] ${a}`)]
              : []),
          ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  }

  async function handleExport(format: 'pdf' | 'docx' | 'pptx') {
    if (!result) return;
    setExporting(format);
    setError(null);

    const effectiveTitle = editableTitle.trim() || result.title || 'Meeting Notes';
    const html = buildExportHtml({ ...result, title: effectiveTitle });
    const plainText = [
      result.summary,
      ...result.keyPoints,
      ...result.actionItems,
      result.transcript,
    ]
      .filter(Boolean)
      .join('\n\n');

    const payload = {
      title: effectiveTitle,
      html,
      plainText,
      fontFamily: 'Plus Jakarta Sans',
      fontSize: 14,
      textColor: '#0F172A',
      alignment: 'left' as const,
      lineHeight: 1.5,
    };

    try {
      const exported =
        format === 'pdf'
          ? await exportTextAsPdf(payload)
          : format === 'docx'
            ? await exportTextAsDocx(payload)
            : await exportTextAsPptx(payload);

      downloadBlob(exported.blob, exported.filename);
      setLastExport(`Downloaded ${exported.filename}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Failed to export as ${format.toUpperCase()}.`);
    } finally {
      setExporting(null);
    }
  }

  function handleReset() {
    if (audioPreviewUrl) URL.revokeObjectURL(audioPreviewUrl);
    setFile(null);
    setAudioPreviewUrl(null);
    setResult(null);
    setEditableTitle('');
    setError(null);
  }

  return (
    <section className="flex flex-1 flex-col border-t border-slate-200/80 lg:flex-row dark:border-white/10">
      {/* Left Studio Pane */}
      <div className="eluntra-dot-grid flex flex-1 flex-col p-4 sm:p-8">
        <div className="mx-auto flex w-full max-w-[860px] flex-1 flex-col gap-6">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#088395]/10 px-3 py-1 text-xs font-semibold text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
                <Mic className="h-3.5 w-3.5" />
                <span>AI Audio Intelligence</span>
              </div>
              <h1 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0A2239] sm:text-3xl dark:text-white">
                Audio to Transcript &amp; Structured Notes
              </h1>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Upload a meeting recording, lecture, or video clip to generate a clean transcript, executive summary, and action items.
              </p>
            </div>
            {(file || result) && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-[#088395] dark:border-white/15 dark:bg-white/5 dark:text-slate-200"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Start Over</span>
              </button>
            )}
          </div>

          {/* Upload & Mode Card */}
          <div className="glass-prism rounded-3xl border border-slate-200/90 p-5 sm:p-6 dark:border-white/12">
            <input
              ref={fileInputRef}
              type="file"
              accept=".mp3,.wav,.m4a,.ogg,.webm,.mp4,.mov,audio/*,video/*"
              onChange={(e) => selectFile(e.target.files?.[0] ?? null)}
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
                  selectFile(e.dataTransfer.files?.[0] ?? null);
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
                  Drop an audio or video file here, or click to browse
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Supports MP3, WAV, M4A, OGG, MP4, WebM · Up to 25 MB
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/90 bg-white/90 p-4 dark:border-white/12 dark:bg-white/[0.05]">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#088395]/12 text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
                      <AudioLines className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-[#0A2239] dark:text-white">
                        {file.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {formatBytes(file.size)} · {file.type || 'audio/video'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="cursor-pointer rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 hover:border-[#088395] hover:text-[#0A2239] dark:border-white/15 dark:text-slate-300 dark:hover:text-white"
                  >
                    Change file
                  </button>
                </div>

                {audioPreviewUrl && (
                  <audio controls src={audioPreviewUrl} className="h-10 w-full" />
                )}

                {/* Mode Selection */}
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {MODE_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      onClick={() => setMode(opt.value)}
                      className={`cursor-pointer rounded-2xl border p-3 text-left transition-all ${
                        mode === opt.value
                          ? 'border-[#088395] bg-[#088395]/10 dark:border-cyan-400 dark:bg-cyan-400/12'
                          : 'border-slate-200/90 bg-white/75 hover:border-slate-300 dark:border-white/12 dark:bg-white/[0.04]'
                      }`}
                    >
                      <p className="text-xs font-bold text-[#0A2239] dark:text-white">{opt.label}</p>
                      <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                        {opt.desc}
                      </p>
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  disabled={processing}
                  onClick={() => void handleTranscribe()}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-[#0A2239] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#088395] disabled:opacity-55 dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300"
                >
                  {processing ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Transcribing &amp; structuring with Gemini 4...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-4 w-4" />
                      <span>Generate Transcript &amp; Notes</span>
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

          {/* Results Pane */}
          {result && (
            <div className="glass-prism rounded-3xl border border-slate-200/90 p-5 sm:p-6 dark:border-white/12">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200/80 pb-4 dark:border-white/10">
                <input
                  type="text"
                  value={editableTitle}
                  onChange={(e) => setEditableTitle(e.target.value)}
                  aria-label="Document title"
                  className="min-w-0 flex-1 bg-transparent font-display text-xl font-bold text-[#0A2239] outline-none focus:text-[#088395] dark:text-white"
                />

                <div className="flex items-center gap-2">
                  <div className="inline-flex rounded-xl border border-slate-200/90 bg-slate-100/80 p-0.5 dark:border-white/12 dark:bg-white/5">
                    <button
                      type="button"
                      onClick={() => setActiveTab('notes')}
                      className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                        activeTab === 'notes'
                          ? 'bg-white text-[#0A2239] shadow-xs dark:bg-cyan-400 dark:text-[#050C16]'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Structured Notes
                    </button>
                    <button
                      type="button"
                      onClick={() => setActiveTab('transcript')}
                      className={`cursor-pointer rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
                        activeTab === 'transcript'
                          ? 'bg-white text-[#0A2239] shadow-xs dark:bg-cyan-400 dark:text-[#050C16]'
                          : 'text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      Full Transcript
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => void handleCopy()}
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
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {activeTab === 'notes' ? (
                <div className="mt-5 space-y-5">
                  <div>
                    <h2 className="text-xs font-bold tracking-wider text-[#088395] uppercase dark:text-cyan-400">
                      Executive Summary
                    </h2>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                      {result.summary || 'No summary returned.'}
                    </p>
                  </div>

                  {result.keyPoints.length > 0 && (
                    <div>
                      <h2 className="text-xs font-bold tracking-wider text-[#088395] uppercase dark:text-cyan-400">
                        Key Points
                      </h2>
                      <ul className="mt-2 space-y-1.5 text-sm text-slate-700 dark:text-slate-200">
                        {result.keyPoints.map((pt, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#088395] dark:bg-cyan-400" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {result.actionItems.length > 0 && (
                    <div>
                      <h2 className="flex items-center gap-1.5 text-xs font-bold tracking-wider text-[#088395] uppercase dark:text-cyan-400">
                        <ListChecks className="h-3.5 w-3.5" />
                        <span>Action Items</span>
                      </h2>
                      <ul className="mt-2 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                        {result.actionItems.map((item, idx) => (
                          <li
                            key={idx}
                            className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 bg-white/75 px-3 py-2 dark:border-white/10 dark:bg-white/[0.04]"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              ) : (
                <div className="mt-5 max-h-[420px] overflow-y-auto rounded-2xl border border-slate-200/80 bg-white/80 p-4 text-sm leading-relaxed whitespace-pre-wrap text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-200">
                  {result.transcript || 'No transcript text available.'}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Right Export Notes Sidebar */}
      <aside className="flex w-full shrink-0 flex-col justify-between border-t border-slate-200/80 bg-white lg:w-[340px] lg:border-t-0 lg:border-l dark:border-white/10 dark:bg-[#081322]">
        <div className="p-6">
          <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
            <h2 className="text-center text-lg font-bold text-[#0A2239] dark:text-white">
              Export Notes
            </h2>
            <p className="mt-1 text-center text-xs text-slate-500 dark:text-slate-400">
              {result
                ? `${result.keyPoints.length} key points · ${result.actionItems.length} action items`
                : 'Transcribe an audio file to unlock exports'}
            </p>
          </div>

          <div className="mt-6 space-y-3">
            <button
              type="button"
              disabled={!result || exporting !== null}
              onClick={() => void handleExport('pdf')}
              className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-rose-500/12 text-rose-600 dark:text-rose-400">
                  <FileText className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0A2239] dark:text-white">
                    Download as PDF
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Formatted `.pdf` report
                  </p>
                </div>
              </div>
              {exporting === 'pdf' ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#088395]" />
              ) : (
                <Download className="h-4 w-4 text-slate-400 group-hover:text-[#088395] dark:group-hover:text-cyan-300" />
              )}
            </button>

            <button
              type="button"
              disabled={!result || exporting !== null}
              onClick={() => void handleExport('docx')}
              className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/12 text-blue-600 dark:text-blue-400">
                  <FileSpreadsheet className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0A2239] dark:text-white">
                    Download as Word
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Editable `.docx` document
                  </p>
                </div>
              </div>
              {exporting === 'docx' ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#088395]" />
              ) : (
                <Download className="h-4 w-4 text-slate-400 group-hover:text-[#088395] dark:group-hover:text-cyan-300" />
              )}
            </button>

            <button
              type="button"
              disabled={!result || exporting !== null}
              onClick={() => void handleExport('pptx')}
              className="group flex w-full cursor-pointer items-center justify-between rounded-2xl border border-slate-200/90 bg-slate-50/70 p-4 text-left transition-all hover:border-[#088395] hover:bg-[#088395]/6 disabled:cursor-not-allowed disabled:opacity-45 dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-cyan-400"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/12 text-amber-600 dark:text-amber-400">
                  <Presentation className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-[#0A2239] dark:text-white">
                    Download as PowerPoint
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    16:9 summary deck `.pptx`
                  </p>
                </div>
              </div>
              {exporting === 'pptx' ? (
                <Loader2 className="h-4 w-4 animate-spin text-[#088395]" />
              ) : (
                <Download className="h-4 w-4 text-slate-400 group-hover:text-[#088395] dark:group-hover:text-cyan-300" />
              )}
            </button>
          </div>
        </div>

        <div className="border-t border-slate-200/80 bg-slate-50/70 p-5 text-xs leading-relaxed text-slate-500 dark:border-white/10 dark:bg-[#060E1A] dark:text-slate-400">
          <strong className="font-semibold text-[#0A2239] dark:text-slate-200">Tip:</strong> Edit the title above before exporting to customize the filename and cover slide heading.
        </div>
      </aside>

      {/* Auto-dismissing Download Toast */}
      {lastExport && (
        <div
          role="status"
          aria-live="polite"
          className="animate-dropdown-in fixed right-5 bottom-20 z-50 flex max-w-sm items-center gap-3 rounded-2xl border border-emerald-500/35 bg-white/95 px-4 py-3 text-xs font-medium text-emerald-800 shadow-2xl backdrop-blur-md sm:right-6 sm:bottom-22 dark:border-emerald-400/30 dark:bg-[#061F1E]/95 dark:text-emerald-300"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-500 dark:text-emerald-400" />
          <span className="truncate">{lastExport}</span>
          <button
            type="button"
            onClick={() => setLastExport(null)}
            aria-label="Dismiss notification"
            className="ml-1 shrink-0 cursor-pointer rounded-md p-0.5 text-emerald-600/70 hover:text-emerald-900 dark:text-emerald-300/70 dark:hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      )}
    </section>
  );
}
