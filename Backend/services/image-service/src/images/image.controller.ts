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
import { ImageService, RequestContext } from './image.service';
import { SupportedImageFormat } from './image.worker';

@Controller('images')
export class ImageController {
  constructor(private readonly imageService: ImageService) {}

  @Post('compress')
  @UseInterceptors(FileInterceptor('file'))
  async compress(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      quality?: number | string;
      format?: SupportedImageFormat;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide an image file, fileBase64, or sourceFileId');
    }
    return this.imageService.compress(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        quality: body?.quality !== undefined ? Number(body.quality) : undefined,
        format: body?.format,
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
      targetFormat?: SupportedImageFormat;
      format?: SupportedImageFormat;
      quality?: number | string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide an image file, fileBase64, or sourceFileId');
    }
    const targetFormat = body?.targetFormat || body?.format || 'webp';
    return this.imageService.convert(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        targetFormat,
        quality: body?.quality !== undefined ? Number(body.quality) : undefined,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('resize')
  @UseInterceptors(FileInterceptor('file'))
  async resize(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      width?: number | string;
      height?: number | string;
      fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
      withoutEnlargement?: boolean | string;
      format?: SupportedImageFormat;
      quality?: number | string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide an image file, fileBase64, or sourceFileId');
    }
    const width = body?.width !== undefined ? Number(body.width) : undefined;
    const height = body?.height !== undefined ? Number(body.height) : undefined;
    if (!width && !height) {
      throw new BadRequestException('Provide at least width or height to resize');
    }
    return this.imageService.resize(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        width,
        height,
        fit: body?.fit,
        withoutEnlargement:
          body?.withoutEnlargement !== undefined
            ? String(body.withoutEnlargement) !== 'false'
            : true,
        format: body?.format,
        quality: body?.quality !== undefined ? Number(body.quality) : undefined,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('crop')
  @UseInterceptors(FileInterceptor('file'))
  async crop(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      left?: number | string;
      top?: number | string;
      width?: number | string;
      height?: number | string;
      format?: SupportedImageFormat;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide an image file, fileBase64, or sourceFileId');
    }
    const width = Number(body?.width);
    const height = Number(body?.height);
    if (!width || !height || Number.isNaN(width) || Number.isNaN(height)) {
      throw new BadRequestException('Provide valid width and height for cropping');
    }
    return this.imageService.crop(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        left: Number(body?.left ?? 0),
        top: Number(body?.top ?? 0),
        width,
        height,
        format: body?.format,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Get('operations/:id')
  async getOperation(@Param('id') id: string) {
    return this.imageService.getOperation(id);
  }

  private extractBuffer(
    file: Express.Multer.File | undefined,
    fileBase64?: string,
  ): Buffer | undefined {
    if (file?.buffer) return file.buffer;
    if (fileBase64) return Buffer.from(fileBase64, 'base64');
    return undefined;
  }

  private ctx(tenantId?: string, userId?: string, correlationId?: string): RequestContext {
    return {
      tenantId: tenantId || 'default',
      userId: userId || 'anonymous',
      correlationId,
    };
  }
}
