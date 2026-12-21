import { Injectable, Logger } from '@nestjs/common';
import { spawn } from 'child_process';
import * as fs from 'fs/promises';
import * as os from 'os';
import * as path from 'path';
import { randomUUID as uuidv4 } from 'crypto';

export type CompressionPreset = 'extreme' | 'recommended' | 'less';
export type VideoFormat = 'mp4' | 'webm' | 'mov' | 'mkv' | 'avi';
export type AudioFormat = 'mp3' | 'aac' | 'wav' | 'ogg';

export interface VideoWorkerResult {
  buffer: Buffer;
  sourceFormat: string;
  targetFormat: string;
  mimeType: string;
  originalSizeBytes: number;
  processedSizeBytes: number;
  reductionPercent: number;
  ffmpegCommand: string;
}

const PRESET_CONFIG: Record<
  CompressionPreset,
  { crf: string; speed: string; audioBitrate: string; scaleFilter?: string }
> = {
  extreme: {
    crf: '32',
    speed: 'veryfast',
    audioBitrate: '64k',
    scaleFilter: "scale='min(1280,iw)':-2",
  },
  recommended: {
    crf: '24',
    speed: 'medium',
    audioBitrate: '128k',
  },
  less: {
    crf: '18',
    speed: 'slow',
    audioBitrate: '192k',
  },
};

@Injectable()
export class VideoWorker {
  private readonly logger = new Logger(VideoWorker.name);
  private readonly ffmpegBin = process.env.FFMPEG_PATH || 'ffmpeg';
  private readonly timeoutMs = Number(process.env.FFMPEG_TIMEOUT_MS || 300_000);

  async checkFfmpegAvailable(): Promise<boolean> {
    return new Promise((resolve) => {
      const proc = spawn(this.ffmpegBin, ['-version'], { stdio: 'ignore' });
      proc.on('error', () => resolve(false));
      proc.on('close', (code) => resolve(code === 0));
    });
  }

  async compressVideo(
    inputBuffer: Buffer,
    options: {
      sourceExt?: string;
      preset?: CompressionPreset;
      crf?: number;
      maxWidth?: number;
    },
  ): Promise<VideoWorkerResult> {
    const preset: CompressionPreset = options.preset || 'recommended';
    const cfg = PRESET_CONFIG[preset] || PRESET_CONFIG.recommended;
    const sourceExt = this.sanitizeExt(options.sourceExt || 'mp4');

    const args: string[] = [
      '-c:v',
      'libx264',
      '-crf',
      String(options.crf ?? cfg.crf),
      '-preset',
      cfg.speed,
      '-pix_fmt',
      'yuv420p',
    ];

    if (options.maxWidth) {
      args.push('-vf', `scale='min(${Math.round(options.maxWidth)},iw)':-2`);
    } else if (cfg.scaleFilter) {
      args.push('-vf', cfg.scaleFilter);
    }

    args.push('-c:a', 'aac', '-b:a', cfg.audioBitrate, '-movflags', '+faststart');

    return this.runFfmpegBuffer(inputBuffer, sourceExt, 'mp4', 'video/mp4', args);
  }

  async convertVideo(
    inputBuffer: Buffer,
    options: { sourceExt?: string; targetFormat: VideoFormat },
  ): Promise<VideoWorkerResult> {
    const sourceExt = this.sanitizeExt(options.sourceExt || 'mp4');
    const targetFormat = this.sanitizeExt(options.targetFormat || 'mp4') as VideoFormat;

    const args: string[] =
      targetFormat === 'webm'
        ? ['-c:v', 'libvpx-vp9', '-crf', '30', '-b:v', '0', '-c:a', 'libopus']
        : ['-c:v', 'libx264', '-crf', '23', '-preset', 'medium', '-c:a', 'aac', '-movflags', '+faststart'];

    const mimeMap: Record<string, string> = {
      mp4: 'video/mp4',
      webm: 'video/webm',
      mov: 'video/quicktime',
      mkv: 'video/x-matroska',
      avi: 'video/x-msvideo',
    };

    return this.runFfmpegBuffer(
      inputBuffer,
      sourceExt,
      targetFormat,
      mimeMap[targetFormat] || 'video/mp4',
      args,
    );
  }

  async trimVideo(
    inputBuffer: Buffer,
    options: {
      sourceExt?: string;
      startTime: string;
      endTime?: string;
      duration?: string;
    },
  ): Promise<VideoWorkerResult> {
    const sourceExt = this.sanitizeExt(options.sourceExt || 'mp4');
    const args: string[] = ['-ss', options.startTime];
    if (options.endTime) {
      args.push('-to', options.endTime);
    } else if (options.duration) {
      args.push('-t', options.duration);
    }
    args.push('-c:v', 'libx264', '-crf', '22', '-c:a', 'aac', '-movflags', '+faststart');

    return this.runFfmpegBuffer(inputBuffer, sourceExt, 'mp4', 'video/mp4', args);
  }

  async extractAudio(
    inputBuffer: Buffer,
    options: { sourceExt?: string; audioFormat?: AudioFormat; bitrate?: string },
  ): Promise<VideoWorkerResult> {
    const sourceExt = this.sanitizeExt(options.sourceExt || 'mp4');
    const audioFormat: AudioFormat = options.audioFormat || 'mp3';
    const bitrate = options.bitrate || '192k';

    const codecMap: Record<AudioFormat, string[]> = {
      mp3: ['-vn', '-c:a', 'libmp3lame', '-b:a', bitrate],
      aac: ['-vn', '-c:a', 'aac', '-b:a', bitrate],
      wav: ['-vn', '-c:a', 'pcm_s16le'],
      ogg: ['-vn', '-c:a', 'libvorbis', '-b:a', bitrate],
    };

    const mimeMap: Record<AudioFormat, string> = {
      mp3: 'audio/mpeg',
      aac: 'audio/aac',
      wav: 'audio/wav',
      ogg: 'audio/ogg',
    };

    return this.runFfmpegBuffer(
      inputBuffer,
      sourceExt,
      audioFormat,
      mimeMap[audioFormat],
      codecMap[audioFormat],
    );
  }

  async videoToGif(
    inputBuffer: Buffer,
    options: {
      sourceExt?: string;
      fps?: number;
      width?: number;
      startTime?: string;
      duration?: string;
    },
  ): Promise<VideoWorkerResult> {
    const sourceExt = this.sanitizeExt(options.sourceExt || 'mp4');
    const fps = Math.min(30, Math.max(5, options.fps ?? 12));
    const width = Math.min(1280, Math.max(160, options.width ?? 480));

    const args: string[] = [];
    if (options.startTime) args.push('-ss', options.startTime);
    if (options.duration) args.push('-t', options.duration);

    const filterComplex = `fps=${fps},scale=${width}:-1:flags=lanczos,split[s0][s1];[s0]palettegen[p];[s1][p]paletteuse`;
    args.push('-vf', filterComplex, '-loop', '0');

    return this.runFfmpegBuffer(inputBuffer, sourceExt, 'gif', 'image/gif', args);
  }

  private async runFfmpegBuffer(
    inputBuffer: Buffer,
    sourceExt: string,
    targetExt: string,
    mimeType: string,
    outputArgs: string[],
  ): Promise<VideoWorkerResult> {
    const workDir = await fs.mkdtemp(path.join(os.tmpdir(), `eluntra-video-${uuidv4()}-`));
    const inputPath = path.join(workDir, `input.${sourceExt}`);
    const outputPath = path.join(workDir, `output.${targetExt}`);
    const fullArgs = ['-y', '-i', inputPath, ...outputArgs, outputPath];

    try {
      await fs.writeFile(inputPath, inputBuffer);
      await this.spawnFfmpeg(fullArgs);
      const outputBuffer = await fs.readFile(outputPath);

      const originalSizeBytes = inputBuffer.length;
      const processedSizeBytes = outputBuffer.length;
      const reductionPercent =
        originalSizeBytes > 0
          ? Number((((originalSizeBytes - processedSizeBytes) / originalSizeBytes) * 100).toFixed(2))
          : 0;

      return {
        buffer: outputBuffer,
        sourceFormat: sourceExt,
        targetFormat: targetExt,
        mimeType,
        originalSizeBytes,
        processedSizeBytes,
        reductionPercent,
        ffmpegCommand: `${this.ffmpegBin} ${outputArgs.join(' ')}`,
      };
    } finally {
      await fs.rm(workDir, { recursive: true, force: true });
    }
  }

  private spawnFfmpeg(args: string[]): Promise<void> {
    return new Promise((resolve, reject) => {
      const proc = spawn(this.ffmpegBin, args, { stdio: ['ignore', 'pipe', 'pipe'] });
      let stderrTail = '';

      const timer = setTimeout(() => {
        proc.kill('SIGKILL');
        reject(new Error(`FFmpeg timed out after ${this.timeoutMs}ms`));
      }, this.timeoutMs);

      proc.stderr.on('data', (chunk: Buffer) => {
        stderrTail = (stderrTail + chunk.toString('utf8')).slice(-2000);
      });

      proc.on('error', (err) => {
        clearTimeout(timer);
        reject(new Error(`Failed to start FFmpeg (${this.ffmpegBin}): ${err.message}`));
      });

      proc.on('close', (code) => {
        clearTimeout(timer);
        if (code === 0) {
          resolve();
        } else {
          this.logger.error(`FFmpeg exited with code ${code}: ${stderrTail}`);
          reject(new Error(`FFmpeg failed with exit code ${code}: ${stderrTail.slice(-400)}`));
        }
      });
    });
  }

  private sanitizeExt(ext: string): string {
    return ext.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'mp4';
  }
}
