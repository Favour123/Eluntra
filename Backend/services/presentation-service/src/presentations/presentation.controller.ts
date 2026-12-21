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
import { PresentationService, RequestContext } from './presentation.service';
import { SlideSpec } from './presentation.worker';

@Controller('presentations')
export class PresentationController {
  constructor(private readonly presentationService: PresentationService) {}

  @Post()
  async create(
    @Body()
    body: {
      title?: string;
      description?: string;
      templateId?: string;
      slides?: SlideSpec[];
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    if (!body?.title) {
      throw new BadRequestException('Presentation title is required');
    }
    return this.presentationService.createPresentation(
      {
        title: body.title,
        description: body.description,
        templateId: body.templateId,
        slides: body.slides,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Get()
  async list(@Headers('x-tenant-id') tenantId?: string) {
    const items = await this.presentationService.listPresentations(tenantId || 'default');
    return { items, count: items.length };
  }

  @Get(':id')
  async getById(@Param('id') id: string) {
    return this.presentationService.getPresentation(id);
  }

  @Post('generate')
  async generate(
    @Body()
    body: {
      title?: string;
      topic?: string;
      description?: string;
      slideCount?: number | string;
      slides?: SlideSpec[];
      templateId?: string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    if (!body?.title && !body?.topic && (!body?.slides || body.slides.length === 0)) {
      throw new BadRequestException('Provide a title, topic, or slides array');
    }
    return this.presentationService.generatePresentation(
      {
        title: body.title,
        topic: body.topic,
        description: body.description,
        slideCount: body.slideCount !== undefined ? Number(body.slideCount) : undefined,
        slides: body.slides,
        templateId: body.templateId,
        jobId: body.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  @Post('convert-docx')
  @UseInterceptors(FileInterceptor('file'))
  async convertDocx(
    @UploadedFile() file: Express.Multer.File | undefined,
    @Body()
    body: {
      fileBase64?: string;
      sourceFileId?: string;
      title?: string;
      maxSlides?: number | string;
      templateId?: string;
      jobId?: string;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    const buffer = file?.buffer
      ? file.buffer
      : body?.fileBase64
        ? Buffer.from(body.fileBase64, 'base64')
        : undefined;

    if (!buffer && !body?.sourceFileId) {
      throw new BadRequestException('Provide a DOCX file, fileBase64, or sourceFileId');
    }

    return this.presentationService.convertDocx(
      {
        buffer,
        sourceFileId: body?.sourceFileId,
        title: body?.title,
        maxSlides: body?.maxSlides !== undefined ? Number(body.maxSlides) : undefined,
        templateId: body?.templateId,
        jobId: body?.jobId,
      },
      this.ctx(tenantId, userId, correlationId),
    );
  }

  private ctx(tenantId?: string, userId?: string, correlationId?: string): RequestContext {
    return {
      tenantId: tenantId || 'default',
      userId: userId || 'anonymous',
      correlationId,
    };
  }
}
