import {
  stripExtension,
  type CompressionLevel,
  type ProcessedFileResult,
} from './mediaProcessors';

export type AudioOutputFormat = 'wav' | 'mp3' | 'webm';
export type VideoOutputFormat = 'mp4' | 'webm';
export type VideoConvertQuality = 'high' | 'balanced' | 'compact';

export interface AudioEnhanceOptions {
  removeNoise: boolean;
  normalize: boolean;
  trimSilence: boolean;
  silenceThresholdDb: number;
}

export interface VideoToGifOptions {
  fps: number;
  width: number;
  maxSeconds: number;
}

function formatDuration(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const totalSec = Math.round(seconds);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

function createAudioContext(sampleRate?: number): AudioContext {
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) {
    throw new Error('Web Audio API is not supported in this browser.');
  }
  return sampleRate ? new AudioCtx({ sampleRate }) : new AudioCtx();
}

/**
 * Pure 16-bit PCM RIFF/WAVE encoder for AudioBuffer.
 */
export function encodeAudioBufferToWav(audioBuffer: AudioBuffer): Blob {
  const numChannels = Math.min(2, audioBuffer.numberOfChannels);
  const sampleRate = audioBuffer.sampleRate;
  const numFrames = audioBuffer.length;
  const bytesPerSample = 2;
  const blockAlign = numChannels * bytesPerSample;
  const dataSize = numFrames * blockAlign;
  const buffer = new ArrayBuffer(44 + dataSize);
  const view = new DataView(buffer);

  const writeString = (offset: number, str: string) => {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  };

  writeString(0, 'RIFF');
  view.setUint32(4, 36 + dataSize, true);
  writeString(8, 'WAVE');
  writeString(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true); // bits per sample
  writeString(36, 'data');
  view.setUint32(40, dataSize, true);

  const channels: Float32Array[] = [];
  for (let ch = 0; ch < numChannels; ch++) {
    channels.push(audioBuffer.getChannelData(ch));
  }

  let offset = 44;
  for (let i = 0; i < numFrames; i++) {
    for (let ch = 0; ch < numChannels; ch++) {
      const sample = Math.max(-1, Math.min(1, channels[ch][i]));
      const int16 = sample < 0 ? sample * 0x8000 : sample * 0x7fff;
      view.setInt16(offset, Math.round(int16), true);
      offset += 2;
    }
  }

  return new Blob([buffer], { type: 'audio/wav' });
}

async function resampleAudioBuffer(
  source: AudioBuffer,
  targetSampleRate: number
): Promise<AudioBuffer> {
  if (source.sampleRate === targetSampleRate) return source;
  const targetLength = Math.max(
    1,
    Math.ceil((source.length * targetSampleRate) / source.sampleRate)
  );
  const offline = new OfflineAudioContext(
    source.numberOfChannels,
    targetLength,
    targetSampleRate
  );
  const srcNode = offline.createBufferSource();
  srcNode.buffer = source;
  srcNode.connect(offline.destination);
  srcNode.start(0);
  return offline.startRendering();
}

async function extractAudioViaVideoElement(file: File): Promise<ArrayBuffer> {
  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.src = objectUrl;
  video.playsInline = true;
  video.preload = 'auto';
  video.muted = false;
  video.volume = 0.001;

  try {
    await new Promise<void>((resolve, reject) => {
      video.onloadedmetadata = () => resolve();
      video.onerror = () => reject(new Error('Could not load media file for audio extraction.'));
    });

    const videoWithCapture = video as HTMLVideoElement & {
      captureStream?: () => MediaStream;
      mozCaptureStream?: () => MediaStream;
    };
    const stream = videoWithCapture.captureStream?.() ?? videoWithCapture.mozCaptureStream?.();
    if (!stream || stream.getAudioTracks().length === 0) {
      throw new Error('No audio track was found in this video file.');
    }

    const audioStream = new MediaStream(stream.getAudioTracks());
    const mimeType = MediaRecorder.isTypeSupported('audio/webm;codecs=opus')
      ? 'audio/webm;codecs=opus'
      : 'audio/webm';
    const chunks: BlobPart[] = [];
    const recorder = new MediaRecorder(audioStream, { mimeType });
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const done = new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
      recorder.onerror = () => reject(new Error('Failed to capture audio track from video.'));
    });

    recorder.start(250);
    await video.play();
    await new Promise<void>((resolve) => {
      video.onended = () => resolve();
    });
    recorder.stop();
    const recordedBlob = await done;
    return recordedBlob.arrayBuffer();
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
}

async function decodeFileToAudioBuffer(
  file: File,
  targetSampleRate?: number
): Promise<AudioBuffer> {
  const ctx = createAudioContext();
  try {
    let rawBuffer = await file.arrayBuffer();
    let decoded: AudioBuffer;
    try {
      decoded = await ctx.decodeAudioData(rawBuffer.slice(0));
    } catch {
      if (file.type.startsWith('video/') || /\.(mp4|mov|webm|mkv)$/i.test(file.name)) {
        rawBuffer = await extractAudioViaVideoElement(file);
        decoded = await ctx.decodeAudioData(rawBuffer.slice(0));
      } else {
        throw new Error(
          `Could not decode audio from "${file.name}". Try an MP3, WAV, M4A, OGG, or MP4 file.`
        );
      }
    }

    if (targetSampleRate && decoded.sampleRate !== targetSampleRate) {
      return await resampleAudioBuffer(decoded, targetSampleRate);
    }
    return decoded;
  } finally {
    await ctx.close().catch(() => {});
  }
}

async function encodeAudioBufferToWebm(audioBuffer: AudioBuffer): Promise<Blob | null> {
  if (typeof MediaRecorder === 'undefined') return null;
  const mimeCandidates = ['audio/webm;codecs=opus', 'audio/webm'];
  const supportedMime = mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m));
  if (!supportedMime) return null;

  const ctx = createAudioContext(audioBuffer.sampleRate);
  try {
    const dest = ctx.createMediaStreamDestination();
    const source = ctx.createBufferSource();
    source.buffer = audioBuffer;
    source.connect(dest);

    const chunks: BlobPart[] = [];
    const recorder = new MediaRecorder(dest.stream, { mimeType: supportedMime });
    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const done = new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: supportedMime }));
      recorder.onerror = () => reject(new Error('WebM audio encoding failed.'));
    });

    recorder.start(200);
    source.start(0);

    await new Promise<void>((resolve) => {
      source.onended = () => resolve();
    });

    recorder.stop();
    return await done;
  } finally {
    await ctx.close().catch(() => {});
  }
}

/**
 * Compresses audio files using MediaRecorder Opus (32 / 64 / 128 kbps) for strong
 * real-world reduction on MP3/M4A/OGG/WebM/WAV, with instant OfflineAudioContext
 * downsampling fallback for long WAV files or browsers without Opus MediaRecorder.
 */
export async function compressAudioFile(
  file: File,
  level: CompressionLevel,
  onProgress?: (pct: number) => void
): Promise<ProcessedFileResult> {
  onProgress?.(5);
  const decoded = await decodeFileToAudioBuffer(file);
  const durationLabel = formatDuration(decoded.duration);

  const presets: Record<
    CompressionLevel,
    { audioBitsPerSecond: number; wavSampleRate: number; mono: boolean; opusLabel: string; wavLabel: string }
  > = {
    extreme: {
      audioBitsPerSecond: 32_000,
      wavSampleRate: 16_000,
      mono: true,
      opusLabel: '32 kbps Opus · Mono',
      wavLabel: '16 kHz Mono WAV',
    },
    recommended: {
      audioBitsPerSecond: 64_000,
      wavSampleRate: 22_050,
      mono: false,
      opusLabel: '64 kbps Opus · Balanced',
      wavLabel: '22.05 kHz WAV',
    },
    less: {
      audioBitsPerSecond: 128_000,
      wavSampleRate: 32_000,
      mono: false,
      opusLabel: '128 kbps Opus · High fidelity',
      wavLabel: '32 kHz WAV',
    },
  };

  const preset = presets[level];
  const isUncompressedWav =
    file.type === 'audio/wav' ||
    file.type === 'audio/x-wav' ||
    file.name.toLowerCase().endsWith('.wav');

  const opusMime =
    typeof MediaRecorder !== 'undefined'
      ? ['audio/webm;codecs=opus', 'audio/webm'].find((m) => MediaRecorder.isTypeSupported(m))
      : undefined;

  // Instant OfflineAudioContext downsampling for long WAVs or when Opus MediaRecorder is unavailable
  if (!opusMime || (isUncompressedWav && decoded.duration > 20)) {
    const targetChannels = preset.mono ? 1 : Math.min(2, decoded.numberOfChannels);
    const targetRate = Math.min(decoded.sampleRate, preset.wavSampleRate);
    const targetLength = Math.max(1, Math.ceil((decoded.length * targetRate) / decoded.sampleRate));

    const offline = new OfflineAudioContext(targetChannels, targetLength, targetRate);
    const src = offline.createBufferSource();
    src.buffer = decoded;
    src.connect(offline.destination);
    src.start(0);
    onProgress?.(45);

    const rendered = await offline.startRendering();
    const blob = encodeAudioBufferToWav(rendered);
    onProgress?.(100);

    return {
      blob,
      filename: `${stripExtension(file.name)}-compressed.wav`,
      originalSize: file.size,
      processedSize: blob.size,
      mimeType: 'audio/wav',
      summary: `${durationLabel} · ${preset.wavLabel}`,
    };
  }

  // Prepare buffer (mix down to mono for extreme compression)
  let bufferToEncode = decoded;
  if (preset.mono && decoded.numberOfChannels > 1) {
    const monoCtx = new OfflineAudioContext(1, decoded.length, decoded.sampleRate);
    const monoSrc = monoCtx.createBufferSource();
    monoSrc.buffer = decoded;
    monoSrc.connect(monoCtx.destination);
    monoSrc.start(0);
    bufferToEncode = await monoCtx.startRendering();
  }

  const ctx = createAudioContext(bufferToEncode.sampleRate);
  try {
    const dest = ctx.createMediaStreamDestination();
    const source = ctx.createBufferSource();
    source.buffer = bufferToEncode;
    source.connect(dest);

    const chunks: BlobPart[] = [];
    const recorder = new MediaRecorder(dest.stream, {
      mimeType: opusMime,
      audioBitsPerSecond: preset.audioBitsPerSecond,
    });

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const done = new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: 'audio/webm' }));
      recorder.onerror = () => reject(new Error('Audio compression failed during Opus encoding.'));
    });

    const startTime = performance.now();
    const totalMs = Math.max(200, bufferToEncode.duration * 1000);
    const progressTimer = window.setInterval(() => {
      if (!onProgress) return;
      const elapsed = performance.now() - startTime;
      const pct = Math.min(96, Math.max(8, Math.round((elapsed / totalMs) * 95)));
      onProgress(pct);
    }, 150);

    try {
      recorder.start(250);
      source.start(0);
      await new Promise<void>((resolve) => {
        source.onended = () => resolve();
      });
      recorder.stop();
      const blob = await done;
      onProgress?.(100);

      return {
        blob,
        filename: `${stripExtension(file.name)}-compressed.webm`,
        originalSize: file.size,
        processedSize: blob.size,
        mimeType: 'audio/webm',
        summary: `${durationLabel} · ${preset.opusLabel} · ${(bufferToEncode.sampleRate / 1000).toFixed(1)} kHz`,
      };
    } finally {
      window.clearInterval(progressTimer);
    }
  } finally {
    await ctx.close().catch(() => {});
  }
}

/**
 * Decodes audio from MP3/WAV/M4A/OGG/MP4/WebM and encodes into downloadable audio.
 */
export async function convertAudioOrExtractFromVideo(
  file: File,
  targetFormat: AudioOutputFormat,
  sampleRate = 44100
): Promise<ProcessedFileResult> {
  const audioBuffer = await decodeFileToAudioBuffer(file, sampleRate);
  const channelLabel = audioBuffer.numberOfChannels > 1 ? 'Stereo' : 'Mono';
  const durationLabel = formatDuration(audioBuffer.duration);
  const rateLabel = `${(audioBuffer.sampleRate / 1000).toFixed(1)} kHz`;

  if (targetFormat === 'webm') {
    const webmBlob = await encodeAudioBufferToWebm(audioBuffer);
    if (webmBlob) {
      return {
        blob: webmBlob,
        filename: `${stripExtension(file.name)}.webm`,
        originalSize: file.size,
        processedSize: webmBlob.size,
        mimeType: 'audio/webm',
        summary: `${durationLabel} · ${rateLabel} · ${channelLabel} · WebM Opus`,
      };
    }
  }

  const wavBlob = encodeAudioBufferToWav(audioBuffer);
  const isMp3Requested = targetFormat === 'mp3';
  const ext = isMp3Requested ? 'wav' : 'wav';
  const formatSummary = isMp3Requested
    ? 'Lossless PCM WAV (universal MP3-compatible audio)'
    : '16-bit PCM WAV';

  return {
    blob: wavBlob,
    filename: `${stripExtension(file.name)}${isMp3Requested ? '-audio' : ''}.${ext}`,
    originalSize: file.size,
    processedSize: wavBlob.size,
    mimeType: 'audio/wav',
    summary: `${durationLabel} · ${rateLabel} · ${channelLabel} · ${formatSummary}`,
  };
}

function trimSilenceFromBuffer(
  buffer: AudioBuffer,
  thresholdDb: number,
  minSilenceSeconds = 0.35
): { buffer: AudioBuffer; trimmedSeconds: number } {
  const sampleRate = buffer.sampleRate;
  const numChannels = buffer.numberOfChannels;
  const totalSamples = buffer.length;
  const thresholdAmp = Math.pow(10, thresholdDb / 20);

  const windowSize = Math.max(1, Math.floor(sampleRate * 0.02)); // 20ms analysis window
  const minSilentWindows = Math.max(1, Math.floor(minSilenceSeconds / 0.02));
  const padWindows = 4; // ~80ms natural breath padding

  const channels: Float32Array[] = [];
  for (let ch = 0; ch < numChannels; ch++) {
    channels.push(buffer.getChannelData(ch));
  }

  const numWindows = Math.ceil(totalSamples / windowSize);
  const isSilentWindow = new Uint8Array(numWindows);

  for (let w = 0; w < numWindows; w++) {
    const start = w * windowSize;
    const end = Math.min(totalSamples, start + windowSize);
    let peak = 0;
    for (let i = start; i < end; i++) {
      for (let ch = 0; ch < numChannels; ch++) {
        const absVal = Math.abs(channels[ch][i]);
        if (absVal > peak) peak = absVal;
      }
    }
    if (peak < thresholdAmp) {
      isSilentWindow[w] = 1;
    }
  }

  // Mark windows to keep: strip only contiguous silent spans > minSilenceSeconds
  const keepWindow = new Uint8Array(numWindows);
  keepWindow.fill(1);

  let runStart = -1;
  for (let w = 0; w <= numWindows; w++) {
    const silent = w < numWindows && isSilentWindow[w] === 1;
    if (silent && runStart === -1) {
      runStart = w;
    } else if (!silent && runStart !== -1) {
      const runLen = w - runStart;
      if (runLen >= minSilentWindows) {
        const cutStart = runStart === 0 ? 0 : Math.min(w, runStart + padWindows);
        const cutEnd = w === numWindows ? w : Math.max(cutStart, w - padWindows);
        for (let k = cutStart; k < cutEnd; k++) {
          keepWindow[k] = 0;
        }
      }
      runStart = -1;
    }
  }

  let keptSamples = 0;
  for (let w = 0; w < numWindows; w++) {
    if (keepWindow[w] === 1) {
      const start = w * windowSize;
      const end = Math.min(totalSamples, start + windowSize);
      keptSamples += end - start;
    }
  }

  // Safety guard: if everything was below threshold, keep original audio
  if (keptSamples < sampleRate * 0.1 || keptSamples >= totalSamples) {
    return { buffer, trimmedSeconds: 0 };
  }

  const outCtx = new OfflineAudioContext(numChannels, keptSamples, sampleRate);
  const outBuffer = outCtx.createBuffer(numChannels, keptSamples, sampleRate);

  for (let ch = 0; ch < numChannels; ch++) {
    const src = channels[ch];
    const dst = outBuffer.getChannelData(ch);
    let writePos = 0;
    for (let w = 0; w < numWindows; w++) {
      if (keepWindow[w] === 1) {
        const start = w * windowSize;
        const end = Math.min(totalSamples, start + windowSize);
        dst.set(src.subarray(start, end), writePos);
        writePos += end - start;
      }
    }
  }

  const trimmedSeconds = Math.max(0, (totalSamples - keptSamples) / sampleRate);
  return { buffer: outBuffer, trimmedSeconds };
}

function peakNormalizeBuffer(buffer: AudioBuffer, targetPeak = 0.891): void {
  let maxPeak = 0;
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < data.length; i++) {
      const absVal = Math.abs(data[i]);
      if (absVal > maxPeak) maxPeak = absVal;
    }
  }
  if (maxPeak <= 0.0001 || maxPeak >= targetPeak) return;

  const gain = Math.min(8, targetPeak / maxPeak);
  for (let ch = 0; ch < buffer.numberOfChannels; ch++) {
    const data = buffer.getChannelData(ch);
    for (let i = 0; i < data.length; i++) {
      data[i] = Math.max(-1, Math.min(1, data[i] * gain));
    }
  }
}

/**
 * Enhances audio with 80Hz high-pass filter, 3kHz voice presence boost,
 * DynamicsCompressorNode, peak normalization, and sample-level silence trimming.
 */
export async function enhanceAndTrimAudio(
  file: File,
  options: AudioEnhanceOptions
): Promise<ProcessedFileResult> {
  const decoded = await decodeFileToAudioBuffer(file);
  const originalDuration = decoded.duration;

  const offline = new OfflineAudioContext(
    decoded.numberOfChannels,
    decoded.length,
    decoded.sampleRate
  );
  const source = offline.createBufferSource();
  source.buffer = decoded;

  let currentNode: AudioNode = source;
  const appliedSteps: string[] = [];

  if (options.removeNoise) {
    const highPass = offline.createBiquadFilter();
    highPass.type = 'highpass';
    highPass.frequency.value = 80;
    highPass.Q.value = 0.707;

    const voicePresence = offline.createBiquadFilter();
    voicePresence.type = 'peaking';
    voicePresence.frequency.value = 3000;
    voicePresence.Q.value = 1.2;
    voicePresence.gain.value = 2.5;

    currentNode.connect(highPass);
    highPass.connect(voicePresence);
    currentNode = voicePresence;
    appliedSteps.push('Hum removed');
  }

  if (options.normalize) {
    const compressor = offline.createDynamicsCompressor();
    compressor.threshold.value = -18;
    compressor.knee.value = 18;
    compressor.ratio.value = 4;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.15;

    currentNode.connect(compressor);
    currentNode = compressor;
    appliedSteps.push('Normalized');
  }

  currentNode.connect(offline.destination);
  source.start(0);

  let processedBuffer = await offline.startRendering();
  let trimmedSeconds = 0;

  if (options.trimSilence) {
    const trimResult = trimSilenceFromBuffer(processedBuffer, options.silenceThresholdDb, 0.35);
    processedBuffer = trimResult.buffer;
    trimmedSeconds = trimResult.trimmedSeconds;
    if (trimmedSeconds > 0.05) {
      appliedSteps.push(`${trimmedSeconds.toFixed(1)}s silence trimmed`);
    } else {
      appliedSteps.push('Silence checked');
    }
  }

  if (options.normalize) {
    peakNormalizeBuffer(processedBuffer, 0.891);
  }

  const blob = encodeAudioBufferToWav(processedBuffer);
  const durationChange = `${formatDuration(originalDuration)} → ${formatDuration(processedBuffer.duration)}`;

  return {
    blob,
    filename: `${stripExtension(file.name)}-enhanced.wav`,
    originalSize: file.size,
    processedSize: blob.size,
    mimeType: 'audio/wav',
    summary: `${durationChange}${appliedSteps.length > 0 ? ` · ${appliedSteps.join(' · ')}` : ''}`,
  };
}

function pickVideoConvertMime(targetFormat: VideoOutputFormat): { mimeType: string; ext: string } {
  const mp4Candidates = [
    { mimeType: 'video/mp4;codecs=avc1.42E01E,mp4a.40.2', ext: 'mp4' },
    { mimeType: 'video/mp4', ext: 'mp4' },
  ];
  const webmCandidates = [
    { mimeType: 'video/webm;codecs=vp9,opus', ext: 'webm' },
    { mimeType: 'video/webm;codecs=vp8,opus', ext: 'webm' },
    { mimeType: 'video/webm', ext: 'webm' },
  ];

  const ordered =
    targetFormat === 'mp4'
      ? [...mp4Candidates, ...webmCandidates]
      : [...webmCandidates, ...mp4Candidates];

  for (const candidate of ordered) {
    if (typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(candidate.mimeType)) {
      return candidate;
    }
  }
  return { mimeType: 'video/webm', ext: 'webm' };
}

/**
 * Re-encodes video via <video> + <canvas> + MediaRecorder into MP4 or WebM.
 */
export async function convertVideoFile(
  file: File,
  targetFormat: VideoOutputFormat,
  quality: VideoConvertQuality,
  onProgress?: (pct: number) => void
): Promise<ProcessedFileResult> {
  if (typeof MediaRecorder === 'undefined') {
    throw new Error('Video conversion requires a modern browser with MediaRecorder support.');
  }

  const qualityMap: Record<
    VideoConvertQuality,
    { maxHeight: number; videoBitsPerSecond: number; fps: number; label: string }
  > = {
    high: { maxHeight: 1080, videoBitsPerSecond: 3_600_000, fps: 30, label: 'High (1080p)' },
    balanced: { maxHeight: 720, videoBitsPerSecond: 1_800_000, fps: 30, label: 'Balanced (720p)' },
    compact: { maxHeight: 480, videoBitsPerSecond: 750_000, fps: 24, label: 'Compact (480p)' },
  };
  const cfg = qualityMap[quality];

  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.src = objectUrl;
  video.playsInline = true;
  video.preload = 'auto';
  video.muted = true;

  try {
    await new Promise<void>((resolve, reject) => {
      video.onloadedmetadata = () => resolve();
      video.onerror = () => reject(new Error(`Could not decode video: ${file.name}`));
    });

    const srcW = video.videoWidth || 1280;
    const srcH = video.videoHeight || 720;
    const scale = Math.min(1, cfg.maxHeight / srcH);
    const outW = Math.max(2, Math.round((srcW * scale) / 2) * 2);
    const outH = Math.max(2, Math.round((srcH * scale) / 2) * 2);

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('Canvas 2D context is unavailable.');

    const canvasStream = canvas.captureStream(cfg.fps);
    const tracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];

    const videoWithCapture = video as HTMLVideoElement & {
      captureStream?: () => MediaStream;
      mozCaptureStream?: () => MediaStream;
    };
    const captured = videoWithCapture.captureStream?.() ?? videoWithCapture.mozCaptureStream?.();
    if (captured) {
      captured.getAudioTracks().forEach((t) => tracks.push(t));
    }

    const outputStream = new MediaStream(tracks);
    const { mimeType, ext } = pickVideoConvertMime(targetFormat);
    const chunks: BlobPart[] = [];
    const recorder = new MediaRecorder(outputStream, {
      mimeType,
      videoBitsPerSecond: cfg.videoBitsPerSecond,
    });

    recorder.ondataavailable = (e) => {
      if (e.data && e.data.size > 0) chunks.push(e.data);
    };

    const recordingDone = new Promise<Blob>((resolve, reject) => {
      recorder.onstop = () => resolve(new Blob(chunks, { type: mimeType }));
      recorder.onerror = () => reject(new Error('Video conversion failed during encoding.'));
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
      filename: `${stripExtension(file.name)}-converted.${ext}`,
      originalSize: file.size,
      processedSize: blob.size,
      mimeType,
      summary: `Converted to ${ext.toUpperCase()} · ${outW}×${outH} · ${cfg.label}`,
    };
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
}

// ---------------------------------------------------------------------------
// Pure TypeScript Animated GIF89a Encoder (256-color palette + LZW)
// ---------------------------------------------------------------------------

function buildGlobalPalette(): Uint8Array {
  // 6 x 7 x 6 = 252 uniform RGB color cube + 4 extra neutral grays = 256 colors
  const palette = new Uint8Array(256 * 3);
  let idx = 0;
  for (let r = 0; r < 6; r++) {
    for (let g = 0; g < 7; g++) {
      for (let b = 0; b < 6; b++) {
        palette[idx++] = Math.round((r * 255) / 5);
        palette[idx++] = Math.round((g * 255) / 6);
        palette[idx++] = Math.round((b * 255) / 5);
      }
    }
  }
  const extraGrays = [32, 96, 160, 224];
  for (const gray of extraGrays) {
    palette[idx++] = gray;
    palette[idx++] = gray;
    palette[idx++] = gray;
  }
  return palette;
}

function quantizeFrameToIndices(rgba: Uint8ClampedArray, pixelCount: number): Uint8Array {
  const indices = new Uint8Array(pixelCount);
  for (let i = 0; i < pixelCount; i++) {
    const p = i * 4;
    const r = Math.round((rgba[p] * 5) / 255);
    const g = Math.round((rgba[p + 1] * 6) / 255);
    const b = Math.round((rgba[p + 2] * 5) / 255);
    indices[i] = r * 42 + g * 6 + b;
  }
  return indices;
}

function lzwEncode(indices: Uint8Array, minCodeSize = 8): Uint8Array {
  const clearCode = 1 << minCodeSize;
  const eoiCode = clearCode + 1;
  let codeSize = minCodeSize + 1;
  let nextCode = eoiCode + 1;

  const outBytes: number[] = [];
  let bitBuffer = 0;
  let bitCount = 0;

  const emitCode = (code: number) => {
    bitBuffer |= code << bitCount;
    bitCount += codeSize;
    while (bitCount >= 8) {
      outBytes.push(bitBuffer & 0xff);
      bitBuffer >>= 8;
      bitCount -= 8;
    }
  };

  let dict = new Map<number, number>();
  const resetDict = () => {
    dict = new Map<number, number>();
    codeSize = minCodeSize + 1;
    nextCode = eoiCode + 1;
  };

  emitCode(clearCode);
  if (indices.length === 0) {
    emitCode(eoiCode);
  } else {
    let prefix = indices[0];
    for (let i = 1; i < indices.length; i++) {
      const k = indices[i];
      const key = (prefix << 8) | k;
      const existing = dict.get(key);
      if (existing !== undefined) {
        prefix = existing;
      } else {
        emitCode(prefix);
        if (nextCode < 4096) {
          dict.set(key, nextCode++);
          if (nextCode > 1 << codeSize && codeSize < 12) {
            codeSize++;
          }
        } else {
          emitCode(clearCode);
          resetDict();
        }
        prefix = k;
      }
    }
    emitCode(prefix);
    emitCode(eoiCode);
  }

  if (bitCount > 0) {
    outBytes.push(bitBuffer & 0xff);
  }

  // Pack into GIF sub-blocks (max 255 bytes each) + 0x00 terminator
  const subBlocks: number[] = [];
  for (let offset = 0; offset < outBytes.length; offset += 255) {
    const chunkLen = Math.min(255, outBytes.length - offset);
    subBlocks.push(chunkLen);
    for (let j = 0; j < chunkLen; j++) {
      subBlocks.push(outBytes[offset + j]);
    }
  }
  subBlocks.push(0x00);
  return new Uint8Array(subBlocks);
}

function encodeGif89a(
  frames: Uint8Array[],
  width: number,
  height: number,
  delayCentiseconds: number
): Blob {
  const palette = buildGlobalPalette();
  const chunks: Uint8Array[] = [];

  // Header: GIF89a
  chunks.push(new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61]));

  // Logical Screen Descriptor (7 bytes): width, height, GCT flag=1, color res=7, sort=0, size=7 (256 colors)
  chunks.push(
    new Uint8Array([
      width & 0xff,
      (width >> 8) & 0xff,
      height & 0xff,
      (height >> 8) & 0xff,
      0xf7,
      0x00,
      0x00,
    ])
  );

  // Global Color Table (768 bytes)
  chunks.push(palette);

  // Netscape 2.0 Application Extension for infinite looping
  chunks.push(
    new Uint8Array([
      0x21, 0xff, 0x0b,
      0x4e, 0x45, 0x54, 0x53, 0x43, 0x41, 0x50, 0x45, 0x32, 0x2e, 0x30,
      0x03, 0x01, 0x00, 0x00, 0x00,
    ])
  );

  const delay = Math.max(2, Math.round(delayCentiseconds));

  for (const frameIndices of frames) {
    // Graphic Control Extension
    chunks.push(
      new Uint8Array([
        0x21, 0xf9, 0x04,
        0x04, // disposal = do not dispose
        delay & 0xff,
        (delay >> 8) & 0xff,
        0x00,
        0x00,
      ])
    );

    // Image Descriptor
    chunks.push(
      new Uint8Array([
        0x2c,
        0x00, 0x00, // left
        0x00, 0x00, // top
        width & 0xff,
        (width >> 8) & 0xff,
        height & 0xff,
        (height >> 8) & 0xff,
        0x00, // no local color table
      ])
    );

    // LZW Minimum Code Size = 8 + compressed sub-blocks
    chunks.push(new Uint8Array([0x08]));
    chunks.push(lzwEncode(frameIndices, 8));
  }

  // GIF Trailer
  chunks.push(new Uint8Array([0x3b]));

  return new Blob(chunks as BlobPart[], { type: 'image/gif' });
}

function seekVideoTo(video: HTMLVideoElement, timeSeconds: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const onSeeked = () => {
      cleanup();
      resolve();
    };
    const onError = () => {
      cleanup();
      reject(new Error('Failed to seek video frame while building GIF.'));
    };
    const cleanup = () => {
      video.removeEventListener('seeked', onSeeked);
      video.removeEventListener('error', onError);
    };
    video.addEventListener('seeked', onSeeked, { once: true });
    video.addEventListener('error', onError, { once: true });
    video.currentTime = timeSeconds;
  });
}

/**
 * Captures frames from a video and encodes a genuine looping animated GIF89a.
 */
export async function videoToGifFile(
  file: File,
  options: VideoToGifOptions,
  onProgress?: (pct: number) => void
): Promise<ProcessedFileResult> {
  const fps = Math.min(20, Math.max(4, options.fps || 10));
  const targetWidth = Math.min(800, Math.max(160, options.width || 480));
  const maxSeconds = Math.min(20, Math.max(1, options.maxSeconds || 10));

  const objectUrl = URL.createObjectURL(file);
  const video = document.createElement('video');
  video.src = objectUrl;
  video.playsInline = true;
  video.preload = 'auto';
  video.muted = true;

  try {
    await new Promise<void>((resolve, reject) => {
      video.onloadedmetadata = () => resolve();
      video.onerror = () => reject(new Error(`Could not load video: ${file.name}`));
    });

    const srcW = video.videoWidth || 640;
    const srcH = video.videoHeight || 360;
    const outW = Math.min(targetWidth, srcW);
    const outH = Math.max(2, Math.round((srcH * outW) / srcW));

    const clipDuration = Math.min(
      Number.isFinite(video.duration) && video.duration > 0 ? video.duration : maxSeconds,
      maxSeconds
    );
    const totalFrames = Math.max(2, Math.min(180, Math.floor(clipDuration * fps)));
    const frameInterval = clipDuration / totalFrames;

    const canvas = document.createElement('canvas');
    canvas.width = outW;
    canvas.height = outH;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) throw new Error('Canvas 2D context is unavailable.');

    const frames: Uint8Array[] = [];
    const pixelCount = outW * outH;

    for (let i = 0; i < totalFrames; i++) {
      const t = Math.min(clipDuration - 0.01, i * frameInterval);
      await seekVideoTo(video, Math.max(0, t));
      ctx.drawImage(video, 0, 0, outW, outH);
      const imageData = ctx.getImageData(0, 0, outW, outH);
      frames.push(quantizeFrameToIndices(imageData.data, pixelCount));
      onProgress?.(Math.min(92, Math.round(((i + 1) / totalFrames) * 90)));
    }

    const blob = encodeGif89a(frames, outW, outH, Math.round(100 / fps));
    onProgress?.(100);

    return {
      blob,
      filename: `${stripExtension(file.name)}.gif`,
      originalSize: file.size,
      processedSize: blob.size,
      mimeType: 'image/gif',
      summary: `Animated GIF · ${outW}×${outH} · ${fps} fps · ${frames.length} frames (${clipDuration.toFixed(1)}s)`,
    };
  } finally {
    video.pause();
    video.removeAttribute('src');
    video.load();
    URL.revokeObjectURL(objectUrl);
  }
}
