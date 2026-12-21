import { Injectable } from '@nestjs/common';
import sharp from 'sharp';

export type SupportedImageFormat = 'jpeg' | 'jpg' | 'png' | 'webp' | 'avif';

export interface ImageWorkerResult {
  buffer: Buffer;
  sourceFormat: string;
  targetFormat: string;
  mimeType: string;
  originalSizeBytes: number;
  processedSizeBytes: number;
  reductionPercent: number;
  width: number;
  height: number;
}

@Injectable()
export class ImageWorker {
  async compressImage(
    inputBuffer: Buffer,
    options?: { quality?: number; format?: SupportedImageFormat },
  ): Promise<ImageWorkerResult> {
    const originalSizeBytes = inputBuffer.length;
    const meta = await sharp(inputBuffer).metadata();
    const sourceFormat = meta.format || 'jpeg';
    const targetFormat = this.normalizeFormat(options?.format || sourceFormat);
    const quality = Math.min(100, Math.max(1, options?.quality ?? 78));

    let pipeline = sharp(inputBuffer).rotate();
    pipeline = this.applyFormat(pipeline, targetFormat, quality);

    const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });
    return this.buildResult(data, sourceFormat, targetFormat, originalSizeBytes, info.width, info.height);
  }

  async convertImage(
    inputBuffer: Buffer,
    targetFormatInput: SupportedImageFormat,
    quality = 85,
  ): Promise<ImageWorkerResult> {
    const originalSizeBytes = inputBuffer.length;
    const meta = await sharp(inputBuffer).metadata();
    const sourceFormat = meta.format || 'unknown';
    const targetFormat = this.normalizeFormat(targetFormatInput);
    const clampedQuality = Math.min(100, Math.max(1, quality));

    let pipeline = sharp(inputBuffer).rotate();
    pipeline = this.applyFormat(pipeline, targetFormat, clampedQuality);

    const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });
    return this.buildResult(data, sourceFormat, targetFormat, originalSizeBytes, info.width, info.height);
  }

  async resizeImage(
    inputBuffer: Buffer,
    options: {
      width?: number;
      height?: number;
      fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
      withoutEnlargement?: boolean;
      format?: SupportedImageFormat;
      quality?: number;
    },
  ): Promise<ImageWorkerResult> {
    const originalSizeBytes = inputBuffer.length;
    const meta = await sharp(inputBuffer).metadata();
    const sourceFormat = meta.format || 'jpeg';
    const targetFormat = this.normalizeFormat(options.format || sourceFormat);

    let pipeline = sharp(inputBuffer)
      .rotate()
      .resize({
        width: options.width,
        height: options.height,
        fit: options.fit || 'inside',
        withoutEnlargement: options.withoutEnlargement ?? true,
      });

    pipeline = this.applyFormat(pipeline, targetFormat, options.quality ?? 85);

    const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });
    return this.buildResult(data, sourceFormat, targetFormat, originalSizeBytes, info.width, info.height);
  }

  async cropImage(
    inputBuffer: Buffer,
    region: { left: number; top: number; width: number; height: number },
    format?: SupportedImageFormat,
  ): Promise<ImageWorkerResult> {
    const originalSizeBytes = inputBuffer.length;
    const meta = await sharp(inputBuffer).metadata();
    const sourceFormat = meta.format || 'jpeg';
    const targetFormat = this.normalizeFormat(format || sourceFormat);

    let pipeline = sharp(inputBuffer).extract({
      left: Math.max(0, Math.round(region.left)),
      top: Math.max(0, Math.round(region.top)),
      width: Math.max(1, Math.round(region.width)),
      height: Math.max(1, Math.round(region.height)),
    });

    pipeline = this.applyFormat(pipeline, targetFormat, 90);

    const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });
    return this.buildResult(data, sourceFormat, targetFormat, originalSizeBytes, info.width, info.height);
  }

  private normalizeFormat(fmt: string): 'jpeg' | 'png' | 'webp' | 'avif' {
    const lower = fmt.toLowerCase();
    if (lower === 'png') return 'png';
    if (lower === 'webp') return 'webp';
    if (lower === 'avif') return 'avif';
    return 'jpeg';
  }

  private applyFormat(
    pipeline: sharp.Sharp,
    format: 'jpeg' | 'png' | 'webp' | 'avif',
    quality: number,
  ): sharp.Sharp {
    switch (format) {
      case 'png':
        return pipeline.png({ compressionLevel: 9, palette: true, quality });
      case 'webp':
        return pipeline.webp({ quality });
      case 'avif':
        return pipeline.avif({ quality });
      case 'jpeg':
      default:
        return pipeline.jpeg({ quality, mozjpeg: true, progressive: true });
    }
  }

  private buildResult(
    buffer: Buffer,
    sourceFormat: string,
    targetFormat: string,
    originalSizeBytes: number,
    width: number,
    height: number,
  ): ImageWorkerResult {
    const processedSizeBytes = buffer.length;
    const reductionPercent =
      originalSizeBytes > 0
        ? Number((((originalSizeBytes - processedSizeBytes) / originalSizeBytes) * 100).toFixed(2))
        : 0;

    return {
      buffer,
      sourceFormat,
      targetFormat,
      mimeType: `image/${targetFormat}`,
      originalSizeBytes,
      processedSizeBytes,
      reductionPercent,
      width,
      height,
    };
  }
}
