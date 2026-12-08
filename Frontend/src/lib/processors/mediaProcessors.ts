export type CompressionLevel = 'extreme' | 'recommended' | 'less';

export interface ProcessedFileResult {
  blob: Blob;
  filename: string;
  originalSize: number;
  processedSize: number;
  mimeType: string;
  summary: string;
}

export function formatBytes(bytes: number): string {
  if (bytes <= 0) return '0 B';
  const units = ['B', 'KB', 'MB', 'GB'];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  const value = bytes / Math.pow(1024, i);
  return `${value >= 100 ? Math.round(value) : value.toFixed(i === 0 ? 0 : 1)} ${units[i]}`;
}

export function downloadBlob(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function stripExtension(name: string): string {
  return name.replace(/\.[^/.]+$/, '');
}

function loadImageElement(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Could not decode image: ${file.name}`));
    };
    img.src = url;
  });
}

function canvasToBlob(canvas: HTMLCanvasElement, mimeType: string, quality: number): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) {
          reject(new Error('Browser failed to encode the image.'));
          return;
        }
        resolve(blob);
      },
      mimeType,
      quality
    );
  });
}

export async function compressImageFile(
  file: File,
  level: CompressionLevel
): Promise<ProcessedFileResult> {
  const img = await loadImageElement(file);
  const presets: Record<CompressionLevel, { maxDim: number; quality: number; label: string }> = {
    extreme: { maxDim: 1280, quality: 0.45, label: 'Extreme (45% quality, max 1280px)' },
    recommended: { maxDim: 1920, quality: 0.72, label: 'Recommended (72% quality, max 1920px)' },
    less: { maxDim: 4096, quality: 0.88, label: 'Less (88% quality, full detail)' },
  };

  const preset = presets[level];
  const scale = Math.min(1, preset.maxDim / Math.max(img.naturalWidth, img.naturalHeight));
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is unavailable.');

  // Prefer WebP for PNGs/WebPs so transparency is kept while still compressing dramatically
  const outputMime =
    file.type === 'image/jpeg' ? 'image/jpeg' : 'image/webp';
  const ext = outputMime === 'image/jpeg' ? 'jpg' : 'webp';

  if (outputMime === 'image/jpeg') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, width, height);
  }
  ctx.drawImage(img, 0, 0, width, height);

  const blob = await canvasToBlob(canvas, outputMime, preset.quality);
  const filename = `${stripExtension(file.name)}-compressed.${ext}`;

  return {
    blob,
    filename,
    originalSize: file.size,
    processedSize: blob.size,
    mimeType: outputMime,
    summary: `${width}×${height} · ${preset.label}`,
  };
}

export async function convertImageFile(
  file: File,
  targetMime: 'image/webp' | 'image/jpeg' | 'image/png',
  quality = 0.9
): Promise<ProcessedFileResult> {
  const img = await loadImageElement(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth;
  canvas.height = img.naturalHeight;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas 2D context is unavailable.');

  if (targetMime === 'image/jpeg') {
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  }
  ctx.drawImage(img, 0, 0);

  const blob = await canvasToBlob(canvas, targetMime, quality);
  const ext = targetMime === 'image/jpeg' ? 'jpg' : targetMime === 'image/png' ? 'png' : 'webp';
  const filename = `${stripExtension(file.name)}.${ext}`;

  return {
    blob,
    filename,
    originalSize: file.size,
    processedSize: blob.size,
    mimeType: targetMime,
    summary: `Converted to ${ext.toUpperCase()} · ${canvas.width}×${canvas.height}`,
  };
}

function pickSupportedVideoMime(): { mimeType: string; ext: string } {
  const candidates = [
    { mimeType: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
    { mimeType: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mimeType: 'video/webm', ext: 'webm' },
  ];
  for (const c of candidates) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(c.mimeType)) {
      return c;
    }
  }
  return { mimeType: 'video/webm', ext: 'webm' };
}

export async function compressVideoFile(
  file: File,
  level: CompressionLevel,
  onProgress?: (pct: number) => void
): Promise<ProcessedFileResult> {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('Video compression requires a modern browser with MediaRecorder support.');
  }

  const presets: Record<
    CompressionLevel,
    { maxHeight: number; videoBitsPerSecond: number; fps: number; label: string }
  > = {
    extreme: { maxHeight: 480, videoBitsPerSecond: 450_000, fps: 24, label: '480p · 450 kbps' },
    recommended: { maxHeight: 720, videoBitsPerSecond: 1_100_000, fps: 30, label: '720p · 1.1 Mbps' },
    less: { maxHeight: 1080, videoBitsPerSecond: 2_400_000, fps: 30, label: '1080p · 2.4 Mbps' },
  };
  const preset = presets[level];

  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.src = objectUrl;
  video.playsInline = true;
  video.preload = 'auto';
  video.muted = true;

  try {
    await new Promise<void>((resolve, reject) => {
      video.onloadedmetadata = () => resolve();
      video.onerror = () => reject(new Error('Could not load video metadata.'));
    });

    const srcW = video.videoWidth || 1280;
    const srcH = video.videoHeight || 720;
    const scale = Math.min(1, preset.maxHeight / srcH);
    // Keep even dimensions for video codecs
    const outW = Math.max(2, Math.round((srcW * scale) / 2) * 2);
    const outH = Math.max(2, Math.round((srcH * scale) / 2) * 2);

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context is unavailable.');

    const canvasStream = canvas.captureStream(preset.fps);
    const combinedTracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];

    // Try to include audio track if captureStream is available on video element
    const videoWithCapture = video as HTMLVideoElement & {
      captureStream?: () => MediaStream;
      mozCaptureStream?: () => MediaStream;
    };
    const mediaStream = videoWithCapture.captureStream?.() ?? videoWithCapture.mozCaptureStream?.();
    if (mediaStream) {
      mediaStream.getAudioTracks().forEach((track) => combinedTracks.push(track));
    }

    const outputStream = new MediaStream(combinedTracks);
    const { mimeType, ext } = pickSupportedVideoMime();

    const chunks: BlobPart[] = [];
    const recorder = new MediaRecorder(outputStream, {
      mimeType,
      videoBitsPerSecond: preset.videoBitsPerSecond,
    });

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const recordingDone = new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
      recorder.onerror = () => reject(new Error('Video compression failed during encoding.'));
    });

    let rafId = 0;
    const drawFrame = () => {
      if (video.ended || video.paused) return;
      ctx.drawImage(video, 0, 0, outW, outH);
      if (video.duration > 0 && onProgress) {
        onProgress(Math.min(99, Math.round((video.currentTime / video.duration) * 100)));
      }
      rafId = requestAnimationFrame(drawFrame);
    };

    recorder.start(250);
    await video.play();
    drawFrame();

    await new Promise<void>((resolve) => {
      video.onended = () => resolve();
    });

    cancelAnimationFrame(rafId);
    ctx.drawImage(video, 0, 0, outW, outH);
    recorder.stop();
    const blob = await recordingDone;
    onProgress?.(100);

    return {
      blob,
      filename: `${stripExtension(file.name)}-compressed.${ext}`,
      originalSize: file.size,
      processedSize: blob.size,
      mimeType,
      summary: `${outW}×${outH} · ${preset.label}`,
    };
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
}
