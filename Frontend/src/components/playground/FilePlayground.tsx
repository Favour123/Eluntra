'use client';

import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  AudioLines,
  CheckCircle2,
  Cloud,
  Download,
  FileText,
  Film,
  GripVertical,
  HardDrive,
  Image as ImageIcon,
  Loader2,
  Music,
  Plus,
  RotateCcw,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import {
  COMPRESSION_OPTIONS,
  PLAYGROUND_TOOLS,
  type PlaygroundToolSlug,
} from '@/data/toolRoutes';
import {
  compressImageFile,
  compressVideoFile,
  convertImageFile,
  downloadBlob,
  formatBytes,
  type CompressionLevel,
  type ProcessedFileResult,
} from '@/lib/processors/mediaProcessors';
import {
  compressPdfFile,
  imagesToPdf,
  mergePdfFiles,
  type ImageToPdfOptions,
} from '@/lib/processors/pdfProcessors';
import {
  compressAudioFile,
  convertAudioOrExtractFromVideo,
  convertVideoFile,
  enhanceAndTrimAudio,
  videoToGifFile,
  type AudioEnhanceOptions,
  type AudioOutputFormat,
  type VideoConvertQuality,
  type VideoOutputFormat,
} from '@/lib/processors/audioProcessors';
import { renderPdfFirstPageThumbnail } from '@/lib/processors/pdfThumbnail';

function MediaResultPreview({ blob, mimeType, filename }: { blob: Blob; mimeType: string; filename: string }) {
  const [url, setUrl] = useState<string | null>(null);

  useEffect(() => {
    const objectUrl = URL.createObjectURL(blob);
    setUrl(objectUrl);
    return () => {
      URL.revokeObjectURL(objectUrl);
    };
  }, [blob]);

  if (!url) return null;

  if (mimeType.startsWith('audio/')) {
    return (
      <div className="mt-2.5 w-full rounded-xl border border-slate-200/80 bg-slate-50/80 p-2.5 dark:border-white/10 dark:bg-[#07111F]">
        <audio src={url} controls className="h-9 w-full" />
      </div>
    );
  }

  if (mimeType === 'image/gif') {
    return (
      <div className="mt-2.5 flex w-full justify-center rounded-xl border border-slate-200/80 bg-slate-50/80 p-2 dark:border-white/10 dark:bg-[#07111F]">
        <img src={url} alt={filename} className="max-h-44 rounded-lg object-contain" />
      </div>
    );
  }

  return null;
}

interface QueuedFile {
  id: string;
  file: File;
  previewUrl?: string;
  isObjectUrl?: boolean;
  pageCount?: number;
  previewLoading?: boolean;
}

interface FilePlaygroundProps {
  slug: PlaygroundToolSlug;
}

export function FilePlayground({ slug }: FilePlaygroundProps) {
  const config = PLAYGROUND_TOOLS[slug];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [files, setFiles] = useState<QueuedFile[]>([]);
  const [dragging, setDragging] = useState(false);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);

  // Tool settings
  const [compressionLevel, setCompressionLevel] = useState<CompressionLevel>('recommended');
  const [pdfLayout, setPdfLayout] = useState<ImageToPdfOptions>({
    pageSize: 'a4',
    orientation: 'portrait',
    margin: 24,
  });
  const [targetImageFormat, setTargetImageFormat] = useState<'image/webp' | 'image/jpeg' | 'image/png'>('image/webp');
  const [imageQuality, setImageQuality] = useState<number>(88);

  // Video converter & GIF settings
  const [videoTargetFormat, setVideoTargetFormat] = useState<VideoOutputFormat>('mp4');
  const [videoConvertQuality, setVideoConvertQuality] = useState<VideoConvertQuality>('balanced');
  const [gifFps, setGifFps] = useState<number>(12);
  const [gifWidth, setGifWidth] = useState<number>(480);
  const [gifMaxSeconds, setGifMaxSeconds] = useState<number>(10);

  // Audio converter & enhancer settings
  const [audioTargetFormat, setAudioTargetFormat] = useState<AudioOutputFormat>(
    slug === 'mp3-converter' || slug === 'mp4-to-mp3' || slug === 'video-to-mp3' ? 'mp3' : 'wav'
  );
  const [audioSampleRate, setAudioSampleRate] = useState<number>(44100);
  const [audioEnhance, setAudioEnhance] = useState<AudioEnhanceOptions>({
    removeNoise: true,
    normalize: true,
    trimSilence: true,
    silenceThresholdDb: -38,
  });

  // Processing state
  const [processing, setProcessing] = useState(false);
  const [progress, setProgress] = useState<number>(0);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<ProcessedFileResult[]>([]);

  // Google Drive modal state
  const [driveModalOpen, setDriveModalOpen] = useState(false);
  const [driveUrl, setDriveUrl] = useState('');
  const [driveLoading, setDriveLoading] = useState(false);
  const [driveMessage, setDriveMessage] = useState<string | null>(null);

  // Clean up object URLs on unmount
  useEffect(() => {
    return () => {
      files.forEach((item) => {
        if (item.previewUrl && item.isObjectUrl) URL.revokeObjectURL(item.previewUrl);
      });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function addFiles(incoming: FileList | File[]) {
    const arr = Array.from(incoming);
    if (arr.length === 0) return;

    setError(null);
    setResults([]);

    const nextItems: QueuedFile[] = arr.map((file) => {
      const isAudio =
        file.type.startsWith('audio/') || /\.(mp3|wav|m4a|ogg|flac|aac)$/i.test(file.name);
      const isMedia =
        file.type.startsWith('image/') || file.type.startsWith('video/') || isAudio;
      const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
      return {
        id: `${file.name}-${file.size}-${crypto.randomUUID()}`,
        file,
        previewUrl: isMedia ? URL.createObjectURL(file) : undefined,
        isObjectUrl: isMedia,
        previewLoading: isPdf,
      };
    });

    setFiles((prev) => {
      if (!config.multiple) {
        prev.forEach((p) => {
          if (p.previewUrl && p.isObjectUrl) URL.revokeObjectURL(p.previewUrl);
        });
        return nextItems.slice(0, 1);
      }
      return [...prev, ...nextItems];
    });

    // Asynchronously render Page 1 thumbnail for any uploaded PDFs
    const itemsToRender = config.multiple ? nextItems : nextItems.slice(0, 1);
    itemsToRender.forEach((item) => {
      if (!item.previewLoading) return;
      renderPdfFirstPageThumbnail(item.file)
        .then(({ dataUrl, pageCount }) => {
          setFiles((prev) =>
            prev.map((f) =>
              f.id === item.id
                ? { ...f, previewUrl: dataUrl, pageCount, previewLoading: false }
                : f
            )
          );
        })
        .catch(() => {
          setFiles((prev) =>
            prev.map((f) => (f.id === item.id ? { ...f, previewLoading: false } : f))
          );
        });
    });
  }

  function removeFile(id: string) {
    setFiles((prev) => {
      const target = prev.find((f) => f.id === id);
      if (target?.previewUrl && target.isObjectUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((f) => f.id !== id);
    });
    setResults([]);
  }

  function reorderFile(fromIndex: number, toIndex: number) {
    if (fromIndex === toIndex) return;
    setFiles((prev) => {
      if (fromIndex < 0 || fromIndex >= prev.length || toIndex < 0 || toIndex >= prev.length) {
        return prev;
      }
      const next = [...prev];
      const [moved] = next.splice(fromIndex, 1);
      next.splice(toIndex, 0, moved);
      return next;
    });
  }

  const canReorder = config.multiple && files.length > 1;

  function resetAll() {
    files.forEach((f) => {
      if (f.previewUrl) URL.revokeObjectURL(f.previewUrl);
    });
    setFiles([]);
    setResults([]);
    setError(null);
    setProgress(0);
  }

  async function handleDriveImport() {
    const trimmed = driveUrl.trim();
    if (!trimmed) {
      setDriveMessage('Paste a public Google Drive file link or direct file URL.');
      return;
    }

    setDriveLoading(true);
    setDriveMessage(null);

    try {
      const res = await fetch('/api/v1/import-drive', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });

      if (!res.ok) {
        let errorMessage =
          'Could not fetch file. Make sure sharing is set to "Anyone with the link".';
        try {
          const data = (await res.json()) as { error?: string };
          if (data.error) errorMessage = data.error;
        } catch {
          // Ignore non-JSON error body
        }
        throw new Error(errorMessage);
      }

      const blob = await res.blob();
      const mimeType =
        (res.headers.get('content-type') || blob.type || 'application/octet-stream')
          .split(';')[0]
          .trim();
      const rawFilenameHeader = res.headers.get('x-imported-filename');
      const fallbackExt =
        slug.includes('pdf') ? 'pdf' : slug.includes('video') ? 'mp4' : 'png';
      let filename = `drive-file.${fallbackExt}`;
      if (rawFilenameHeader) {
        try {
          filename = decodeURIComponent(rawFilenameHeader);
        } catch {
          filename = rawFilenameHeader;
        }
      }

      const importedFile = new File([blob], filename, { type: mimeType });
      addFiles([importedFile]);
      setDriveUrl('');
      setDriveModalOpen(false);
    } catch (err) {
      setDriveMessage(
        err instanceof Error ? err.message : 'Unable to import from that link.'
      );
    } finally {
      setDriveLoading(false);
    }
  }

  async function handleProcess() {
    if (files.length === 0) return;
    if (slug === 'merge-pdf' && files.length < 2) {
      setError('Add at least 2 PDF files to merge them.');
      return;
    }

    const isFrameProgressTool =
      slug === 'compress-video' ||
      slug === 'video-converter' ||
      slug === 'mp4-converter' ||
      slug === 'mov-to-mp4' ||
      slug === 'video-to-gif';

    setProcessing(true);
    setError(null);
    setProgress(isFrameProgressTool ? 1 : 15);
    setResults([]);

    try {
      const rawFiles = files.map((f) => f.file);
      const outputs: ProcessedFileResult[] = [];

      if (slug === 'compress-pdf') {
        for (let i = 0; i < rawFiles.length; i++) {
          outputs.push(await compressPdfFile(rawFiles[i], compressionLevel));
          setProgress(Math.round(((i + 1) / rawFiles.length) * 100));
        }
      } else if (slug === 'merge-pdf') {
        outputs.push(await mergePdfFiles(rawFiles));
        setProgress(100);
      } else if (slug === 'image-to-pdf') {
        outputs.push(await imagesToPdf(rawFiles, pdfLayout));
        setProgress(100);
      } else if (slug === 'compress-image') {
        for (let i = 0; i < rawFiles.length; i++) {
          outputs.push(await compressImageFile(rawFiles[i], compressionLevel));
          setProgress(Math.round(((i + 1) / rawFiles.length) * 100));
        }
      } else if (slug === 'convert-image') {
        for (let i = 0; i < rawFiles.length; i++) {
          outputs.push(await convertImageFile(rawFiles[i], targetImageFormat, imageQuality / 100));
          setProgress(Math.round(((i + 1) / rawFiles.length) * 100));
        }
      } else if (slug === 'compress-video') {
        const res = await compressVideoFile(rawFiles[0], compressionLevel, (pct) => setProgress(pct));
        outputs.push(res);
      } else if (slug === 'video-converter' || slug === 'mp4-converter' || slug === 'mov-to-mp4') {
        const res = await convertVideoFile(
          rawFiles[0],
          videoTargetFormat,
          videoConvertQuality,
          (pct) => setProgress(pct)
        );
        outputs.push(res);
      } else if (slug === 'video-to-gif') {
        const res = await videoToGifFile(
          rawFiles[0],
          { fps: gifFps, width: gifWidth, maxSeconds: gifMaxSeconds },
          (pct) => setProgress(pct)
        );
        outputs.push(res);
      } else if (
        slug === 'audio-converter' ||
        slug === 'mp3-converter' ||
        slug === 'mp4-to-mp3' ||
        slug === 'video-to-mp3'
      ) {
        for (let i = 0; i < rawFiles.length; i++) {
          outputs.push(
            await convertAudioOrExtractFromVideo(rawFiles[i], audioTargetFormat, audioSampleRate)
          );
          setProgress(Math.round(((i + 1) / rawFiles.length) * 100));
        }
      } else if (slug === 'enhance-audio') {
        for (let i = 0; i < rawFiles.length; i++) {
          outputs.push(await enhanceAndTrimAudio(rawFiles[i], audioEnhance));
          setProgress(Math.round(((i + 1) / rawFiles.length) * 100));
        }
      } else if (slug === 'compress-audio') {
        for (let i = 0; i < rawFiles.length; i++) {
          const fileBase = (i / rawFiles.length) * 100;
          const fileSpan = 100 / rawFiles.length;
          outputs.push(
            await compressAudioFile(rawFiles[i], compressionLevel, (pct) =>
              setProgress(Math.min(100, Math.round(fileBase + (pct / 100) * fileSpan)))
            )
          );
        }
      }

      setResults(outputs);
      // Auto-trigger download if single file result
      if (outputs.length === 1) {
        downloadBlob(outputs[0].blob, outputs[0].filename);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong while processing your file.');
    } finally {
      setProcessing(false);
    }
  }

  const totalOriginal = results.reduce((sum, r) => sum + r.originalSize, 0);
  const totalProcessed = results.reduce((sum, r) => sum + r.processedSize, 0);
  const savingsPct =
    totalOriginal > 0 ? Math.round(((totalOriginal - totalProcessed) / totalOriginal) * 100) : 0;

  return (
    <div className="flex flex-1 flex-col">
      <input
        ref={fileInputRef}
        type="file"
        accept={config.accept}
        multiple={config.multiple}
        className="hidden"
        onChange={(e) => {
          if (e.target.files) addFiles(e.target.files);
          e.target.value = '';
        }}
      />

      {/* STAGE 1: Empty upload dropzone */}
      {files.length === 0 ? (
        <section className="eluntra-dot-grid flex flex-1 flex-col items-center justify-center px-4 py-14 sm:px-6 sm:py-20">
          <div className="mx-auto w-full max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#088395]/25 bg-[#088395]/8 px-3 py-1 text-xs font-semibold text-[#088395] dark:border-cyan-400/25 dark:bg-cyan-400/10 dark:text-cyan-300">
              {config.category}
            </span>
            <h1 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-[#0A2239] sm:text-5xl dark:text-white">
              {config.title}
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-base text-slate-600 dark:text-slate-300">
              {config.subtitle}
            </p>

            {/* Interactive Dropzone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragging(true);
              }}
              onDragLeave={() => setDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setDragging(false);
                if (e.dataTransfer.files) addFiles(e.dataTransfer.files);
              }}
              className={`glass-prism mt-8 rounded-3xl border-2 border-dashed p-8 transition-all duration-200 sm:p-12 ${
                dragging
                  ? 'scale-[1.01] border-[#088395] bg-cyan-50/70 dark:border-cyan-400 dark:bg-cyan-950/30'
                  : 'border-slate-300/90 dark:border-white/20'
              }`}
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#088395]/12 text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
                <Upload className="h-7 w-7" aria-hidden="true" />
              </div>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#0A2239] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#0A2239]/25 transition-all hover:-translate-y-0.5 hover:bg-[#088395] dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300 cursor-pointer"
                >
                  <HardDrive className="h-4 w-4" aria-hidden="true" />
                  <span>Select from device</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setDriveMessage(null);
                    setDriveModalOpen(true);
                  }}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3.5 text-sm font-semibold text-[#0A2239] transition-all hover:-translate-y-0.5 hover:border-[#088395] hover:text-[#088395] dark:border-white/20 dark:bg-white/5 dark:text-white dark:hover:border-cyan-400 dark:hover:text-cyan-300 cursor-pointer"
                >
                  <Cloud className="h-4 w-4" aria-hidden="true" />
                  <span>Google Drive</span>
                </button>
              </div>

              <p className="mt-4 text-xs text-slate-500 dark:text-slate-400">
                or drag &amp; drop {config.acceptLabel.toLowerCase()} here
              </p>
            </div>
          </div>
        </section>
      ) : (
        /* STAGE 2 & 3: Two-pane playground matching iLovePDF reference */
        <section className="flex flex-1 flex-col border-t border-slate-200/80 lg:flex-row dark:border-white/10">
          {/* Left Canvas: Preview cards + floating '+' button */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              if (draggedIndex === null) setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              if (draggedIndex !== null) {
                setDraggedIndex(null);
                setDragOverIndex(null);
                return;
              }
              if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
                addFiles(e.dataTransfer.files);
              }
            }}
            className={`eluntra-dot-grid relative flex flex-1 flex-col items-center justify-center p-6 sm:p-10 ${
              dragging ? 'ring-2 ring-inset ring-[#088395]' : ''
            }`}
          >
            {/* Floating Add More button with file count badge (like reference screenshot) */}
            <div className="absolute top-5 right-5 z-20 flex items-center gap-2">
              {config.multiple && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Add more files from device"
                  className="relative flex h-12 w-12 items-center justify-center rounded-full bg-[#088395] text-white shadow-lg shadow-[#088395]/35 transition-transform hover:scale-105 active:scale-95 dark:bg-cyan-400 dark:text-[#050C16] cursor-pointer"
                >
                  <Plus className="h-5 w-5" />
                  <span className="absolute -top-1.5 -left-1.5 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#0A2239] px-1.5 text-[11px] font-bold text-white ring-2 ring-white dark:bg-white dark:text-[#050C16] dark:ring-[#050C16]">
                    {files.length}
                  </span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setDriveMessage(null);
                  setDriveModalOpen(true);
                }}
                title="Import from Google Drive"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0A2239] shadow-sm transition-colors hover:border-[#088395] hover:text-[#088395] dark:border-white/20 dark:bg-[#0D1A2D] dark:text-white dark:hover:border-cyan-400 cursor-pointer"
              >
                <Cloud className="h-4 w-4" />
              </button>
            </div>

            {/* Completed Results Banner */}
            {results.length > 0 ? (
              <div className="w-full max-w-2xl rounded-3xl border border-emerald-500/30 bg-white p-6 shadow-xl sm:p-8 dark:bg-[#0B1728]">
                <div className="flex items-center gap-3 text-emerald-600 dark:text-emerald-400">
                  <CheckCircle2 className="h-7 w-7 shrink-0" />
                  <div>
                    <h2 className="text-lg font-bold text-[#0A2239] dark:text-white">
                      Your {results.length === 1 ? 'file is' : `${results.length} files are`} ready!
                    </h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {formatBytes(totalOriginal)} → {formatBytes(totalProcessed)}
                      {savingsPct > 0 ? ` (${savingsPct}% smaller)` : ''}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 divide-y divide-slate-200/80 rounded-2xl border border-slate-200/80 dark:divide-white/10 dark:border-white/10">
                  {results.map((item) => (
                    <li
                      key={item.filename}
                      className="flex flex-col gap-1 px-4 py-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-[#0A2239] dark:text-white">
                            {item.filename}
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {item.summary} · {formatBytes(item.processedSize)}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => downloadBlob(item.blob, item.filename)}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#088395] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#0A2239] dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300 cursor-pointer"
                        >
                          <Download className="h-3.5 w-3.5" />
                          <span>Download</span>
                        </button>
                      </div>
                      {(item.mimeType.startsWith('audio/') || item.mimeType === 'image/gif') && (
                        <MediaResultPreview
                          blob={item.blob}
                          mimeType={item.mimeType}
                          filename={item.filename}
                        />
                      )}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-[#0A2239] dark:text-slate-300 dark:hover:text-white cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Start over with new files</span>
                  </button>
                  {results.length > 1 && (
                    <button
                      type="button"
                      onClick={() => results.forEach((r) => downloadBlob(r.blob, r.filename))}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0A2239] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#088395] dark:bg-white dark:text-[#050C16] cursor-pointer"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download all ({results.length})</span>
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Preview Cards Grid */
              <div className="mt-10 flex w-full max-w-4xl flex-wrap items-center justify-center gap-6">
                {files.map((item, idx) => {
                  const isImage = item.file.type.startsWith('image/');
                  const isVideo = item.file.type.startsWith('video/');
                  const isAudio =
                    item.file.type.startsWith('audio/') ||
                    /\.(mp3|wav|m4a|ogg|flac|aac)$/i.test(item.file.name);

                  const isDragged = draggedIndex === idx;
                  const isDropTarget = dragOverIndex === idx && draggedIndex !== null && draggedIndex !== idx;

                  return (
                    <div
                      key={item.id}
                      draggable={canReorder}
                      onDragStart={(e) => {
                        if (!canReorder) return;
                        e.stopPropagation();
                        setDraggedIndex(idx);
                        e.dataTransfer.effectAllowed = 'move';
                        e.dataTransfer.setData('text/plain', String(idx));
                      }}
                      onDragOver={(e) => {
                        if (draggedIndex === null) return;
                        e.preventDefault();
                        e.stopPropagation();
                        e.dataTransfer.dropEffect = 'move';
                        if (dragOverIndex !== idx) setDragOverIndex(idx);
                      }}
                      onDragLeave={() => {
                        if (dragOverIndex === idx) setDragOverIndex(null);
                      }}
                      onDrop={(e) => {
                        if (draggedIndex === null) return;
                        e.preventDefault();
                        e.stopPropagation();
                        reorderFile(draggedIndex, idx);
                        setDraggedIndex(null);
                        setDragOverIndex(null);
                      }}
                      onDragEnd={() => {
                        setDraggedIndex(null);
                        setDragOverIndex(null);
                      }}
                      className={`group relative flex w-56 flex-col items-center rounded-2xl border bg-white p-4 shadow-md transition-all dark:bg-[#0C1829] ${
                        canReorder ? 'cursor-grab active:cursor-grabbing' : ''
                      } ${
                        isDragged
                          ? 'scale-95 border-[#088395] opacity-45 dark:border-cyan-400'
                          : isDropTarget
                            ? 'scale-[1.03] border-[#088395] ring-2 ring-[#088395]/40 shadow-xl dark:border-cyan-400 dark:ring-cyan-400/40'
                            : 'border-slate-200/90 hover:-translate-y-1 hover:shadow-xl dark:border-white/15'
                      }`}
                    >
                      {/* Position & Drag Handle badge */}
                      {canReorder && (
                        <div className="absolute top-2.5 left-2.5 z-10 flex items-center gap-1 rounded-full bg-[#0A2239]/85 px-2 py-0.5 text-[11px] font-bold text-white shadow-xs dark:bg-cyan-400 dark:text-[#050C16]">
                          <GripVertical className="h-3 w-3 opacity-80" aria-hidden="true" />
                          <span>{idx + 1}</span>
                        </div>
                      )}
                      {/* Remove action */}
                      <div className="absolute top-2.5 right-2.5 z-10 flex items-center gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
                        <button
                          type="button"
                          onClick={() => removeFile(item.id)}
                          aria-label={`Remove ${item.file.name}`}
                          className="flex h-7 w-7 items-center justify-center rounded-full bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Thumbnail */}
                      <div className="flex h-52 w-full items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-slate-50 p-2 dark:border-white/10 dark:bg-[#07111F]">
                        {isImage && item.previewUrl ? (
                          <img
                            src={item.previewUrl}
                            alt={item.file.name}
                            className="h-full w-full object-contain"
                          />
                        ) : isVideo && item.previewUrl ? (
                          <video
                            src={item.previewUrl}
                            controls
                            muted
                            className="h-full w-full object-contain"
                          />
                        ) : isAudio && item.previewUrl ? (
                          <div className="flex h-full w-full flex-col items-center justify-center gap-3 px-2">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#088395]/12 text-[#088395] dark:bg-cyan-400/15 dark:text-cyan-300">
                              <AudioLines className="h-7 w-7" aria-hidden="true" />
                            </div>
                            <span className="rounded-full bg-[#088395]/10 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#088395] uppercase dark:bg-cyan-400/15 dark:text-cyan-300">
                              Audio Track
                            </span>
                            <audio src={item.previewUrl} controls className="h-8 w-full" />
                          </div>
                        ) : item.previewUrl ? (
                          /* Real rendered Page 1 preview of the uploaded PDF */
                          <img
                            src={item.previewUrl}
                            alt={`First page preview of ${item.file.name}`}
                            className="h-full max-w-full rounded-md bg-white object-contain shadow-sm ring-1 ring-slate-200/80"
                          />
                        ) : item.previewLoading ? (
                          <div className="flex h-44 w-32 flex-col items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white/80 p-3 text-slate-400 dark:border-slate-700 dark:bg-slate-900">
                            <Loader2 className="h-5 w-5 animate-spin text-[#088395] dark:text-cyan-400" />
                            <span className="text-[10px] font-medium">Rendering page 1…</span>
                          </div>
                        ) : (
                          /* Fallback card if PDF could not be previewed */
                          <div className="flex h-44 w-32 flex-col justify-between rounded-lg border border-slate-200 bg-white p-3 shadow-xs dark:border-slate-700 dark:bg-slate-900">
                            <div className="flex items-center justify-between">
                              <FileText className="h-5 w-5 text-[#088395] dark:text-cyan-400" />
                              <span className="rounded bg-[#088395]/10 px-1.5 py-0.5 text-[9px] font-bold text-[#088395] uppercase dark:bg-cyan-400/15 dark:text-cyan-300">
                                PDF
                              </span>
                            </div>
                            <div className="flex items-center justify-end text-[9px] font-medium text-slate-400">
                              <span>{formatBytes(item.file.size)}</span>
                            </div>
                          </div>
                        )}
                      </div>

                      <p
                        title={item.file.name}
                        className="mt-3 w-full truncate text-center text-xs font-semibold text-[#0A2239] dark:text-slate-100"
                      >
                        {item.file.name}
                      </p>
                      <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500 dark:text-slate-400">
                        {isVideo ? (
                          <Film className="h-3 w-3" />
                        ) : isAudio ? (
                          <Music className="h-3 w-3" />
                        ) : isImage ? (
                          <ImageIcon className="h-3 w-3" />
                        ) : (
                          <FileText className="h-3 w-3" />
                        )}
                        <span>
                          {item.pageCount
                            ? `${item.pageCount} ${item.pageCount === 1 ? 'page' : 'pages'} · `
                            : ''}
                          {formatBytes(item.file.size)}
                        </span>
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Settings Sidebar (matching reference screenshot layout) */}
          <aside className="flex w-full shrink-0 flex-col justify-between border-t border-slate-200/80 bg-white lg:w-[350px] lg:border-t-0 lg:border-l dark:border-white/10 dark:bg-[#081322]">
            <div className="p-6">
              <div className="border-b border-slate-200/80 pb-4 dark:border-white/10">
                <h2 className="text-center text-lg font-bold text-[#0A2239] dark:text-white">
                  {config.sidebarTitle}
                </h2>
              </div>

              {/* Compression level radio cards (Compress PDF, Compress Video, Compress Image, Compress Audio) */}
              {(slug === 'compress-pdf' ||
                slug === 'compress-video' ||
                slug === 'compress-image' ||
                slug === 'compress-audio') && (
                <div className="mt-5 space-y-3" role="radiogroup" aria-label="Compression level">
                  {COMPRESSION_OPTIONS.map((opt) => {
                    const selected = compressionLevel === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        role="radio"
                        aria-checked={selected}
                        onClick={() => setCompressionLevel(opt.id)}
                        className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-all cursor-pointer ${
                          selected
                            ? 'border-[#088395] bg-[#088395]/6 ring-1 ring-[#088395]/30 dark:border-cyan-400 dark:bg-cyan-400/10'
                            : 'border-slate-200/90 hover:border-slate-300 dark:border-white/10 dark:hover:border-white/25'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                            selected
                              ? 'border-[#088395] dark:border-cyan-400'
                              : 'border-slate-400 dark:border-slate-500'
                          }`}
                        >
                          {selected && (
                            <span className="h-2 w-2 rounded-full bg-[#088395] dark:bg-cyan-400" />
                          )}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-semibold text-[#0A2239] dark:text-white">
                              {opt.title}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {opt.description}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              {/* Merge PDF order summary */}
              {slug === 'merge-pdf' && (
                <div className="mt-5 space-y-3">
                  <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Drag any PDF card or item below to place it 1st, 2nd, 3rd, and so on.
                  </p>
                  <ol className="space-y-2">
                    {files.map((item, i) => {
                      const isRowDragged = draggedIndex === i;
                      const isRowTarget =
                        dragOverIndex === i && draggedIndex !== null && draggedIndex !== i;

                      return (
                        <li
                          key={item.id}
                          draggable={canReorder}
                          onDragStart={(e) => {
                            if (!canReorder) return;
                            setDraggedIndex(i);
                            e.dataTransfer.effectAllowed = 'move';
                            e.dataTransfer.setData('text/plain', String(i));
                          }}
                          onDragOver={(e) => {
                            if (draggedIndex === null) return;
                            e.preventDefault();
                            e.dataTransfer.dropEffect = 'move';
                            if (dragOverIndex !== i) setDragOverIndex(i);
                          }}
                          onDrop={(e) => {
                            if (draggedIndex === null) return;
                            e.preventDefault();
                            reorderFile(draggedIndex, i);
                            setDraggedIndex(null);
                            setDragOverIndex(null);
                          }}
                          onDragEnd={() => {
                            setDraggedIndex(null);
                            setDragOverIndex(null);
                          }}
                          className={`flex items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs transition-all ${
                            canReorder ? 'cursor-grab active:cursor-grabbing' : ''
                          } ${
                            isRowDragged
                              ? 'border-[#088395] bg-[#088395]/10 opacity-50 dark:border-cyan-400'
                              : isRowTarget
                                ? 'border-[#088395] bg-[#088395]/12 ring-1 ring-[#088395]/40 dark:border-cyan-400 dark:bg-cyan-400/15'
                                : 'border-slate-200/80 bg-slate-50 hover:border-slate-300 dark:border-white/10 dark:bg-white/5 dark:hover:border-white/25'
                          }`}
                        >
                          <span className="flex min-w-0 items-center gap-2 font-medium text-[#0A2239] dark:text-slate-200">
                            {canReorder && (
                              <GripVertical
                                className="h-3.5 w-3.5 shrink-0 text-slate-400"
                                aria-hidden="true"
                              />
                            )}
                            <span className="truncate">
                              {i + 1}. {item.file.name}
                            </span>
                          </span>
                          <span className="shrink-0 text-slate-400">
                            {formatBytes(item.file.size)}
                          </span>
                        </li>
                      );
                    })}
                  </ol>
                </div>
              )}

              {/* Image to PDF page layout options */}
              {slug === 'image-to-pdf' && (
                <div className="mt-5 space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Page size
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(['a4', 'letter', 'fit'] as const).map((sz) => (
                        <button
                          key={sz}
                          type="button"
                          onClick={() => setPdfLayout((prev) => ({ ...prev, pageSize: sz }))}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold uppercase cursor-pointer ${
                            pdfLayout.pageSize === sz
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {sz === 'fit' ? 'Fit' : sz}
                        </button>
                      ))}
                    </div>
                  </div>

                  {pdfLayout.pageSize !== 'fit' && (
                    <div>
                      <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Orientation
                      </label>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        {(['portrait', 'landscape'] as const).map((orient) => (
                          <button
                            key={orient}
                            type="button"
                            onClick={() => setPdfLayout((prev) => ({ ...prev, orientation: orient }))}
                            className={`rounded-lg border px-3 py-2 text-xs font-semibold capitalize cursor-pointer ${
                              pdfLayout.orientation === orient
                                ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                                : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                            }`}
                          >
                            {orient}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Margin
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[
                        { label: 'None', value: 0 },
                        { label: 'Small', value: 16 },
                        { label: 'Normal', value: 32 },
                      ].map((m) => (
                        <button
                          key={m.label}
                          type="button"
                          onClick={() => setPdfLayout((prev) => ({ ...prev, margin: m.value }))}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                            pdfLayout.margin === m.value
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {m.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Convert image format options */}
              {slug === 'convert-image' && (
                <div className="mt-5 space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Target format
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(
                        [
                          { label: 'WebP', value: 'image/webp' },
                          { label: 'JPG', value: 'image/jpeg' },
                          { label: 'PNG', value: 'image/png' },
                        ] as const
                      ).map((fmt) => (
                        <button
                          key={fmt.value}
                          type="button"
                          onClick={() => setTargetImageFormat(fmt.value)}
                          className={`rounded-lg border px-3 py-2.5 text-xs font-semibold cursor-pointer ${
                            targetImageFormat === fmt.value
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {fmt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {targetImageFormat !== 'image/png' && (
                    <div>
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                        <span>Quality</span>
                        <span>{imageQuality}%</span>
                      </div>
                      <input
                        type="range"
                        min={40}
                        max={100}
                        value={imageQuality}
                        onChange={(e) => setImageQuality(Number(e.target.value))}
                        className="mt-2 w-full accent-[#088395]"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* Video converter options */}
              {(slug === 'video-converter' || slug === 'mp4-converter' || slug === 'mov-to-mp4') && (
                <div className="mt-5 space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Target format
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {(
                        [
                          { label: 'MP4', value: 'mp4' },
                          { label: 'WebM', value: 'webm' },
                        ] as const
                      ).map((fmt) => (
                        <button
                          key={fmt.value}
                          type="button"
                          onClick={() => setVideoTargetFormat(fmt.value)}
                          className={`rounded-lg border px-3 py-2.5 text-xs font-semibold cursor-pointer ${
                            videoTargetFormat === fmt.value
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {fmt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Quality preset
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {(
                        [
                          { label: 'High', value: 'high' },
                          { label: 'Balanced', value: 'balanced' },
                          { label: 'Compact', value: 'compact' },
                        ] as const
                      ).map((q) => (
                        <button
                          key={q.value}
                          type="button"
                          onClick={() => setVideoConvertQuality(q.value)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                            videoConvertQuality === q.value
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {q.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Video to GIF options */}
              {slug === 'video-to-gif' && (
                <div className="mt-5 space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Frame rate (FPS)
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[8, 12, 15].map((fps) => (
                        <button
                          key={fps}
                          type="button"
                          onClick={() => setGifFps(fps)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                            gifFps === fps
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {fps} FPS
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Output width
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[360, 480, 640].map((w) => (
                        <button
                          key={w}
                          type="button"
                          onClick={() => setGifWidth(w)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                            gifWidth === w
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {w}px
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Max clip length
                    </label>
                    <div className="mt-2 grid grid-cols-3 gap-2">
                      {[5, 10, 15].map((sec) => (
                        <button
                          key={sec}
                          type="button"
                          onClick={() => setGifMaxSeconds(sec)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                            gifMaxSeconds === sec
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {sec}s
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Audio converter & video-to-audio options */}
              {(slug === 'audio-converter' ||
                slug === 'mp3-converter' ||
                slug === 'mp4-to-mp3' ||
                slug === 'video-to-mp3') && (
                <div className="mt-5 space-y-5">
                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Output format
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2">
                      {(
                        [
                          { label: 'WAV (Lossless PCM)', value: 'wav' },
                          { label: 'MP3-compatible Audio', value: 'mp3' },
                          { label: 'WebM Audio (Opus)', value: 'webm' },
                        ] as const
                      ).map((fmt) => (
                        <button
                          key={fmt.value}
                          type="button"
                          onClick={() => setAudioTargetFormat(fmt.value)}
                          className={`rounded-lg border px-3 py-2.5 text-left text-xs font-semibold cursor-pointer ${
                            audioTargetFormat === fmt.value
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {fmt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                      Sample rate
                    </label>
                    <div className="mt-2 grid grid-cols-2 gap-2">
                      {[
                        { label: '44.1 kHz', value: 44100 },
                        { label: '48 kHz', value: 48000 },
                      ].map((sr) => (
                        <button
                          key={sr.value}
                          type="button"
                          onClick={() => setAudioSampleRate(sr.value)}
                          className={`rounded-lg border px-3 py-2 text-xs font-semibold cursor-pointer ${
                            audioSampleRate === sr.value
                              ? 'border-[#088395] bg-[#088395]/10 text-[#088395] dark:border-cyan-400 dark:text-cyan-300'
                              : 'border-slate-200 text-slate-600 dark:border-white/10 dark:text-slate-300'
                          }`}
                        >
                          {sr.label}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Audio Cleaner & Silence Trimmer options */}
              {slug === 'enhance-audio' && (
                <div className="mt-5 space-y-4">
                  {(
                    [
                      {
                        key: 'removeNoise' as const,
                        title: 'Remove Background Hum',
                        desc: '80 Hz high-pass filter + 3 kHz vocal clarity boost',
                      },
                      {
                        key: 'normalize' as const,
                        title: 'Normalize Volume',
                        desc: 'Dynamic compression & peak leveling to -1 dBFS',
                      },
                      {
                        key: 'trimSilence' as const,
                        title: 'Trim Dead Silence',
                        desc: 'Strip pauses longer than 0.35s automatically',
                      },
                    ] as const
                  ).map((toggle) => {
                    const active = audioEnhance[toggle.key];
                    return (
                      <button
                        key={toggle.key}
                        type="button"
                        onClick={() =>
                          setAudioEnhance((prev) => ({ ...prev, [toggle.key]: !prev[toggle.key] }))
                        }
                        className={`flex w-full items-start justify-between gap-3 rounded-xl border p-3.5 text-left transition-all cursor-pointer ${
                          active
                            ? 'border-[#088395] bg-[#088395]/6 dark:border-cyan-400 dark:bg-cyan-400/10'
                            : 'border-slate-200/90 dark:border-white/10'
                        }`}
                      >
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0A2239] dark:text-white">
                            {toggle.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                            {toggle.desc}
                          </p>
                        </div>
                        <span
                          className={`mt-0.5 flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition-colors ${
                            active
                              ? 'bg-[#088395] dark:bg-cyan-400'
                              : 'bg-slate-300 dark:bg-white/20'
                          }`}
                        >
                          <span
                            className={`h-4 w-4 rounded-full bg-white shadow-xs transition-transform dark:bg-[#050C16] ${
                              active ? 'translate-x-4' : 'translate-x-0'
                            }`}
                          />
                        </span>
                      </button>
                    );
                  })}

                  {audioEnhance.trimSilence && (
                    <div className="pt-1">
                      <div className="flex items-center justify-between text-xs font-semibold text-slate-600 dark:text-slate-300">
                        <span>Silence Sensitivity</span>
                        <span>{audioEnhance.silenceThresholdDb} dB</span>
                      </div>
                      <input
                        type="range"
                        min={-55}
                        max={-20}
                        step={1}
                        value={audioEnhance.silenceThresholdDb}
                        onChange={(e) =>
                          setAudioEnhance((prev) => ({
                            ...prev,
                            silenceThresholdDb: Number(e.target.value),
                          }))
                        }
                        className="mt-2 w-full accent-[#088395]"
                      />
                      <div className="mt-1 flex justify-between text-[10px] text-slate-400">
                        <span>Gentle (-55 dB)</span>
                        <span>Aggressive (-20 dB)</span>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {error && (
                <div className="mt-4 rounded-xl border border-rose-500/30 bg-rose-50 px-3.5 py-2.5 text-xs text-rose-700 dark:bg-rose-950/40 dark:text-rose-300">
                  {error}
                </div>
              )}

              {processing && (
                <div className="mt-5">
                  <div className="flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                    <span>{config.processingLabel}</span>
                    <span>{progress}%</span>
                  </div>
                  <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-[#088395] to-cyan-400 transition-all duration-200"
                      style={{ width: `${Math.max(progress, 6)}%` }}
                    />
                  </div>
                  {(slug === 'compress-video' ||
                    slug === 'video-converter' ||
                    slug === 'mp4-converter' ||
                    slug === 'mov-to-mp4' ||
                    slug === 'video-to-gif') && (
                    <p className="mt-2 text-[11px] text-slate-500 dark:text-slate-400">
                      {slug === 'video-to-gif'
                        ? 'Capturing video frames and encoding GIF89a in your browser…'
                        : 'Re-encoding video frames in your browser. Keep this tab active until complete.'}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Pinned bottom action button */}
            <div className="border-t border-slate-200/80 bg-slate-50/70 p-5 dark:border-white/10 dark:bg-[#060E1A]">
              <button
                type="button"
                disabled={processing || files.length === 0}
                onClick={handleProcess}
                className="relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-2xl bg-[#088395] px-6 py-4 text-base font-bold text-white shadow-lg shadow-[#088395]/30 transition-all hover:bg-[#0A2239] disabled:cursor-not-allowed disabled:opacity-50 dark:bg-cyan-400 dark:text-[#050C16] dark:hover:bg-cyan-300 cursor-pointer"
              >
                <span
                  aria-hidden="true"
                  className="animate-pill-sheen pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/25 to-transparent"
                />
                {processing ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{config.processingLabel}</span>
                  </>
                ) : (
                  <>
                    <span>{config.actionLabel}</span>
                    <ArrowRight className="h-5 w-5" />
                  </>
                )}
              </button>
            </div>
          </aside>
        </section>
      )}

      {/* Google Drive Import Modal */}
      {driveModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Import from Google Drive"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl dark:border-white/15 dark:bg-[#0B1728]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Cloud className="h-5 w-5 text-[#088395] dark:text-cyan-400" />
                <h3 className="text-base font-bold text-[#0A2239] dark:text-white">
                  Import from Google Drive
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setDriveModalOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400">
              Paste a shared Google Drive file link (set to &ldquo;Anyone with the link&rdquo;) or a direct file URL to load it into the playground.
            </p>

            <input
              type="url"
              value={driveUrl}
              onChange={(e) => setDriveUrl(e.target.value)}
              placeholder="https://drive.google.com/file/d/..."
              className="mt-4 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 outline-none focus:border-[#088395] dark:border-white/15 dark:bg-[#060E1A] dark:text-white"
            />

            {driveMessage && (
              <p className="mt-2.5 text-xs text-amber-700 dark:text-amber-300">{driveMessage}</p>
            )}

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setDriveModalOpen(false)}
                className="rounded-xl px-4 py-2 text-xs font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={driveLoading}
                onClick={handleDriveImport}
                className="inline-flex items-center gap-2 rounded-xl bg-[#088395] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0A2239] disabled:opacity-50 dark:bg-cyan-400 dark:text-[#050C16] cursor-pointer"
              >
                {driveLoading && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                <span>Import file</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
