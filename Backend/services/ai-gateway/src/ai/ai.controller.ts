import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  Param,
  Post,
  Query,
  Res,
} from '@nestjs/common';
import { Response } from 'express';
import { AiService } from './ai.service';
import { ChatRequestDto } from './dto/chat.dto';
import { GenerateRequestDto } from './dto/generate.dto';
import { CreateSlideOutlineDto } from './dto/slide-outline.dto';
import { RequestContext } from './types/ai.types';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('chat')
  @HttpCode(HttpStatus.OK)
  async chat(
    @Body() dto: ChatRequestDto,
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('authorization') authorization?: string,
  ) {
    return this.aiService.chat(dto, this.buildContext(tenantId, userId, authorization));
  }

  @Post('chat/stream')
  @HttpCode(HttpStatus.OK)
  async chatStream(
    @Body() dto: ChatRequestDto,
    @Res() res: Response,
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('authorization') authorization?: string,
  ): Promise<void> {
    res.setHeader('Content-Type', 'text/event-stream; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');
    res.flushHeaders?.();

    const emitter = {
      send: (event: string, data: unknown) => {
        if (!res.writableEnded) {
          res.write(`event: ${event}\ndata: ${JSON.stringify(data)}\n\n`);
        }
      },
    };

    try {
      await this.aiService.chatStream(
        dto,
        this.buildContext(tenantId, userId, authorization),
        emitter,
      );
    } finally {
      if (!res.writableEnded) {
        res.end();
      }
    }
  }

  @Get('sessions')
  async listSessions(
    @Query('limit') limit?: string,
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
  ) {
    const parsedLimit = limit ? Number(limit) : 25;
    const sessions = await this.aiService.listSessions(
      this.buildContext(tenantId, userId),
      Number.isFinite(parsedLimit) ? parsedLimit : 25,
    );
    return { sessions };
  }

  @Get('sessions/:id')
  async getSession(
    @Param('id') id: string,
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
  ) {
    return this.aiService.getSession(id, this.buildContext(tenantId, userId));
  }

  @Post('generate')
  @HttpCode(HttpStatus.OK)
  async generate(
    @Body() dto: GenerateRequestDto,
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('authorization') authorization?: string,
  ) {
    return this.aiService.generate(dto, this.buildContext(tenantId, userId, authorization));
  }

  @Post('create-slide-outline')
  @HttpCode(HttpStatus.OK)
  async createSlideOutline(
    @Body() dto: CreateSlideOutlineDto,
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
    @Headers('authorization') authorization?: string,
  ) {
    return this.aiService.createSlideOutline(
      dto,
      this.buildContext(tenantId, userId, authorization),
    );
  }

  @Get('usage')
  async getUsage(
    @Query('days') days?: string,
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-user-id') userId?: string,
  ) {
    const parsedDays = days ? Number(days) : 30;
    return this.aiService.getUsage(
      this.buildContext(tenantId, userId),
      Number.isFinite(parsedDays) ? parsedDays : 30,
    );
  }

  private buildContext(
    tenantId?: string,
    userId?: string,
    authorization?: string,
  ): RequestContext {
    return {
      tenantId: tenantId?.trim() || 'default',
      userId: userId?.trim() || 'anonymous',
      authorization,
    };
  }
}
