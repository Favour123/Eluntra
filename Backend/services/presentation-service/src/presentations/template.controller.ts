import { BadRequestException, Body, Controller, Get, Headers, Post } from '@nestjs/common';
import { PresentationService, RequestContext } from './presentation.service';

@Controller('templates')
export class TemplateController {
  constructor(private readonly presentationService: PresentationService) {}

  @Post()
  async create(
    @Body()
    body: {
      name?: string;
      description?: string;
      sourceFileId?: string;
      primaryColor?: string;
      secondaryColor?: string;
      accentColor?: string;
      backgroundColor?: string;
      fontFamily?: string;
      layoutConfig?: Record<string, unknown>;
    },
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-correlation-id') correlationId?: string,
  ) {
    if (!body?.name) {
      throw new BadRequestException('Template name is required');
    }
    const ctx: RequestContext = {
      tenantId: tenantId || 'default',
      userId: userId || 'anonymous',
      correlationId,
    };
    return this.presentationService.createTemplate(
      {
        name: body.name,
        description: body.description,
        sourceFileId: body.sourceFileId,
        primaryColor: body.primaryColor,
        secondaryColor: body.secondaryColor,
        accentColor: body.accentColor,
        backgroundColor: body.backgroundColor,
        fontFamily: body.fontFamily,
        layoutConfig: body.layoutConfig,
      },
      ctx,
    );
  }

  @Get()
  async list(@Headers('x-tenant-id') tenantId?: string) {
    const items = await this.presentationService.listTemplates(tenantId || 'default');
    return { items, count: items.length };
  }
}
