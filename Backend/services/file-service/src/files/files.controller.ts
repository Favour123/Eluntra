import {
  Body,
  Controller,
  Delete,
  Get,
  Headers,
  Param,
  Post,
  Put,
  Query,
  Req,
  Res,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import * as fs from 'fs';
import {
  CompleteUploadDto,
  CreateUploadSessionDto,
  ListFilesQueryDto,
} from './dto/files.dto';
import { FilesService } from './files.service';

@Controller('files')
export class FilesController {
  constructor(private readonly filesService: FilesService) {}

  @Post('upload-session')
  async createUploadSession(
    @Body() dto: CreateUploadSessionDto,
    @Headers('x-user-id') userId?: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.filesService.createUploadSession(dto, {
      userId: userId || 'anonymous',
      tenantId: tenantId || 'default-tenant',
    });
  }

  @Post(':id/complete-upload')
  async completeUpload(
    @Param('id') id: string,
    @Body() dto: CompleteUploadDto,
    @Headers('x-user-id') userId?: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.filesService.completeUpload(id, dto, {
      userId: userId || 'anonymous',
      tenantId: tenantId || 'default-tenant',
    });
  }

  @Get()
  async listFiles(
    @Query() query: ListFilesQueryDto,
    @Headers('x-user-id') userId?: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.filesService.listFiles(
      {
        userId: userId || 'anonymous',
        tenantId: tenantId || 'default-tenant',
      },
      query.limit ?? 50,
      query.offset ?? 0,
    );
  }

  @Get('local-download/:id')
  async localDownload(@Param('id') id: string, @Res() res: Response) {
    const { filePath, filename, mimeType } = await this.filesService.getLocalDownloadFile(id);
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename.replace(/"/g, '')}"`);
    fs.createReadStream(filePath).pipe(res);
  }

  @Put('local-upload/:id')
  async localUpload(@Param('id') id: string, @Req() req: Request) {
    const chunks: Buffer[] = [];
    for await (const chunk of req) {
      chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk));
    }
    const buffer = Buffer.concat(chunks);
    return this.filesService.handleLocalUpload(id, buffer);
  }

  @Get(':id')
  async getFile(
    @Param('id') id: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.filesService.getFile(id, {
      userId: userId || 'anonymous',
      tenantId: tenantId || 'default-tenant',
    });
  }

  @Get(':id/download')
  async getDownloadUrl(
    @Param('id') id: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.filesService.getDownloadUrl(id, {
      userId: userId || 'anonymous',
      tenantId: tenantId || 'default-tenant',
    });
  }

  @Delete(':id')
  async deleteFile(
    @Param('id') id: string,
    @Headers('x-user-id') userId?: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.filesService.deleteFile(id, {
      userId: userId || 'anonymous',
      tenantId: tenantId || 'default-tenant',
    });
  }
}
