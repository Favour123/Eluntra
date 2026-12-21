import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  UploadedFile,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import * as path from 'path';
import { RequestContext, VideoService } from './video.service';
import { AudioFormat, CompressionPreset, VideoFormat } from './video.worker';

@Controller('videos')
export class VideoController {
  constructor(private readonly videoService: VideoService) {}

  @Post('compress')
  @UseInterceptors(FileInterceptor('file'))
  async compress(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      sourceExt?: string;
      preset?: CompressionPreset;
      crf?: number | string;
      maxWidth?: number | string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a video file, fileBase64, or sourceFileId');
    }
    return this.videoService.compress(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        sourceExt: this.extractExt(file, body?.sourceExt),
        preset: body?.preset || 'recommended',
        crf: body?.crf !== undefined ? Number(body.crf) : undefined,
        maxWidth: body?.maxWidth !== undefined ? Number(body.maxWidth) : undefined,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('convert')
  @UseInterceptors(FileInterceptor('file'))
  async convert(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      sourceExt?: string;
      targetFormat?: VideoFormat;
      format?: VideoFormat;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a video file, fileBase64, or sourceFileId');
    }
    return this.videoService.convert(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        sourceExt: this.extractExt(file, body?.sourceExt),
        targetFormat: body?.targetFormat || body?.format || 'mp4',
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('trim')
  @UseInterceptors(FileInterceptor('file'))
  async trim(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      sourceExt?: string;
      startTime?: string;
      endTime?: string;
      duration?: string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a video file, fileBase64, or sourceFileId');
    }
    return this.videoService.trim(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        sourceExt: this.extractExt(file, body?.sourceExt),
        startTime: body?.startTime || '00:00:00',
        endTime: body?.endTime,
        duration: body?.duration,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('extract-audio')
  @UseInterceptors(FileInterceptor('file'))
  async extractAudio(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      sourceExt?: string;
      audioFormat?: AudioFormat;
      bitrate?: string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a video file, fileBase64, or sourceFileId');
    }
    return this.videoService.extractAudio(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        sourceExt: this.extractExt(file, body?.sourceExt),
        audioFormat: body?.audioFormat || 'mp3',
        bitrate: body?.bitrate,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('to-gif')
  @UseInterceptors(FileInterceptor('file'))
  async toGif(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      sourceExt?: string;
      fps?: number | string;
      width?: number | string;
      startTime?: string;
      duration?: string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a video file, fileBase64, or sourceFileId');
    }
    return this.videoService.toGif(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        sourceExt: this.extractExt(file, body?.sourceExt),
        fps: body?.fps !== undefined ? Number(body.fps) : undefined,
        width: body?.width !== undefined ? Number(body.width) : undefined,
        startTime: body?.startTime,
        duration: body?.duration,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Get('operations/:id')
  async getOperation(@Param('id') id: string) {
    return this.videoService.getOperation(id);
  }

  private extractBuffer(
    file: Express.Multer.File | undefined,
    fileBase64?: string,
  ): Buffer | undefined {
    if (file?.buffer) return file.buffer;
    if (fileBase64) return Buffer.from(fileBase64, 'base64');
    return undefined;
  }

  private extractExt(file: Express.Multer.File | undefined, fallback?: string): string {
    if (fallback) return fallback;
    if (file?.originalname) {
      const ext = path.extname(file.originalname).replace('.', '');
      if (ext) return ext;
    }
    return 'mp4';
  }

  private ctx(tenantId?: string, userId?: string, correlationId?: string): RequestContext {
    return {
      tenantId: tenantId || 'default',
      userId: userId || 'anonymous',
      correlationId,
    };
  }
}
