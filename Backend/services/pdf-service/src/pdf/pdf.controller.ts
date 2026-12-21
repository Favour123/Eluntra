import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Headers,
  Param,
  Post,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { PdfService, RequestContext } from './pdf.service';
import { ImageInput } from './pdf.worker';

@Controller('pdf')
export class PdfController {
  constructor(private readonly pdfService: PdfService) {}

  @Post('compress')
  @UseInterceptors(FileInterceptor('file'))
  async compress(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      jobId?: string;
      quality?: 'low' | 'medium' | 'high';
      targetSizeBytes?: number;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a PDF file, fileBase64, or sourceFileId');
    }
    return this.pdfService.compress(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        jobId: body?.jobId,
        quality: body?.quality,
        targetSizeBytes: body?.targetSizeBytes ? Number(body.targetSizeBytes) : undefined,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('merge')
  @UseInterceptors(FilesInterceptor('files', 20))
  async merge(
    @UploadedFiles() files: Express.Multer.File[] | undefined,
    @Body()
    body: {
      filesBase64?: string[];
      sourceFileIds?: string[];
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffers: Buffer[] = [];
    if (files && files.length > 0) {
      for (const f of files) buffers.push(f.buffer);
    } else if (Array.isArray(body?.filesBase64)) {
      for (const b64 of body.filesBase64) buffers.push(Buffer.from(b64, 'base64'));
    }

    if (buffers.length === 0 && (!body?.sourceFileIds || body.sourceFileIds.length === 0)) {
      throw new BadRequestException('Provide PDF files, filesBase64, or sourceFileIds');
    }

    return this.pdfService.merge(
      {
        buffers: buffers.length > 0 ? buffers : undefined,
        sourceFileIds: body?.sourceFileIds,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('split')
  @UseInterceptors(FileInterceptor('file'))
  async split(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      ranges?: string;
      pages?: number[] | string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a PDF file, fileBase64, or sourceFileId');
    }
    const pages = this.parsePages(body?.pages);
    return this.pdfService.split(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        ranges: body?.ranges,
        pages,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('images-to-pdf')
  @UseInterceptors(FilesInterceptor('files', 30))
  async imagesToPdf(
    @UploadedFiles() files: Express.Multer.File[] | undefined,
    @Body()
    body: {
      imagesBase64?: Array<{ data: string; mimeType?: string }>;
      sourceFileIds?: string[];
      pageSize?: 'A4' | 'LETTER' | 'FIT';
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const images: ImageInput[] = [];
    if (files && files.length > 0) {
      for (const f of files) {
        images.push({ buffer: f.buffer, mimeType: f.mimetype || 'image/jpeg' });
      }
    } else if (Array.isArray(body?.imagesBase64)) {
      for (const item of body.imagesBase64) {
        images.push({
          buffer: Buffer.from(item.data, 'base64'),
          mimeType: item.mimeType || 'image/jpeg',
        });
      }
    }

    if (images.length === 0 && (!body?.sourceFileIds || body.sourceFileIds.length === 0)) {
      throw new BadRequestException('Provide image files, imagesBase64, or sourceFileIds');
    }

    return this.pdfService.imagesToPdf(
      {
        images: images.length > 0 ? images : undefined,
        sourceFileIds: body?.sourceFileIds,
        pageSize: body?.pageSize || 'A4',
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('rotate')
  @UseInterceptors(FileInterceptor('file'))
  async rotate(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      degrees?: number | string;
      pages?: number[] | string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = this.extractBuffer(file, body?.fileBase64);
    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a PDF file, fileBase64, or sourceFileId');
    }
    const degrees = Number(body?.degrees ?? 90);
    const pages = this.parsePages(body?.pages);
    return this.pdfService.rotate(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        degrees,
        pages,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Get('operations/:id')
  async getOperation(@Param('id') id: string) {
    return this.pdfService.getOperation(id);
  }

  private extractBuffer(
    file: Express.Multer.File | undefined,
    fileBase64?: string,
  ): Buffer | undefined {
    if (file?.buffer) return file.buffer;
    if (fileBase64) return Buffer.from(fileBase64, 'base64');
    return undefined;
  }

  private parsePages(pages?: number[] | string): number[] | undefined {
    if (!pages) return undefined;
    if (Array.isArray(pages)) return pages.map(Number).filter((n) => !Number.isNaN(n));
    return pages
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => !Number.isNaN(n));
  }

  private ctx(tenantId?: string, userId?: string, correlationId?: string): RequestContext {
    return {
      tenantId: tenantId || 'default',
      userId: userId || 'anonymous',
      correlationId,
    };
  }
}
