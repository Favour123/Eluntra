import {
  Body,
  Controller,
  Get,
  Headers,
  HttpCode,
  HttpStatus,
  MessageEvent,
  Param,
  Post,
  Query,
  Sse,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { CreateJobDto, ListJobsQueryDto } from './dto/jobs.dto';
import { JobsService } from './jobs.service';

@Controller('jobs')
export class JobsController {
  constructor(private readonly jobsService: JobsService) {}

  @Post()
  async createJob(
    @Body() dto: CreateJobDto,
    @Headers('x-user-id') userId?: string,
    @Headers('x-tenant-id') tenantId?: string,
    @Headers('x-correlation-id') correlationId?: string,
    @Headers('idempotency-key') idempotencyKey?: string,
  ) {
    return this.jobsService.createJob(dto, {
      userId: userId || 'anonymous',
      tenantId: tenantId || 'default-tenant',
      correlationId,
      idempotencyKey,
    });
  }

  @Get()
  async listJobs(
    @Query() query: ListJobsQueryDto,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.jobsService.listJobs(tenantId || 'default-tenant', query);
  }

  @Get(':id')
  async getJob(
    @Param('id') id: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.jobsService.getJob(id, tenantId || 'default-tenant');
  }

  @Sse(':id/progress')
  async streamProgress(
    @Param('id') id: string,
    @Headers('x-tenant-id') tenantId?: string,
  ): Promise<Observable<MessageEvent>> {
    return this.jobsService.streamJobProgress(id, tenantId || 'default-tenant');
  }

  @Post(':id/cancel')
  @HttpCode(HttpStatus.OK)
  async cancelJob(
    @Param('id') id: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.jobsService.cancelJob(id, tenantId || 'default-tenant');
  }

  @Post(':id/retry')
  @HttpCode(HttpStatus.OK)
  async retryJob(
    @Param('id') id: string,
    @Headers('x-tenant-id') tenantId?: string,
  ) {
    return this.jobsService.retryJob(id, tenantId || 'default-tenant');
  }
}
