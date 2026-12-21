import { Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import * as fs from 'fs';
import { DatabaseService } from '../database/database.service';
import { StorageService } from '../storage/storage.service';
import { CompleteUploadDto, CreateUploadSessionDto } from './dto/files.dto';

export interface FileRecord {
  id: string;
  owner_user_id: string;
  tenant_id: string;
  filename: string;
  mime_type: string;
  size_bytes: string | number;
  storage_key: string;
  bucket: string;
  status: string;
  checksum: string | null;
  metadata: Record<string, unknown>;
  created_at: Date;
  updated_at: Date;
  deleted_at: Date | null;
}

export interface FileVersionRecord {
  id: string;
  file_id: string;
  version_number: number;
  storage_key: string;
  size_bytes: string | number;
  checksum: string | null;
  created_at: Date;
}

interface RequestIdentity {
  userId: string;
  tenantId: string;
}

@Injectable()
export class FilesService {
  constructor(
    private readonly db: DatabaseService,
    private readonly storage: StorageService,
  ) {}

  async createUploadSession(dto: CreateUploadSessionDto, identity: RequestIdentity) {
    const fileId = randomUUID();
    const safeName = dto.filename.replace(/[^a-zA-Z0-9._-]/g, '_');
    const storageKey = `${identity.tenantId}/${fileId}/${safeName}`;
    const bucket = this.storage.getBucketName();

    const { uploadUrl, expiresAt } = await this.storage.createPresignedUploadUrl(
      fileId,
      storageKey,
      dto.mimeType,
    );

    const fileRes = await this.db.query<FileRecord>(
      `INSERT INTO files (
         id, owner_user_id, tenant_id, filename, mime_type, size_bytes,
         storage_key, bucket, status, metadata
       )
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, 'PENDING_UPLOAD', $9)
       RETURNING *`,
      [
        fileId,
        identity.userId,
        identity.tenantId,
        dto.filename,
        dto.mimeType,
        dto.sizeBytes ?? 0,
        storageKey,
        bucket,
        JSON.stringify(dto.metadata ?? {}),
      ],
    );

    const sessionRes = await this.db.query<{
      id: string;
      status: string;
      expires_at: Date;
    }>(
      `INSERT INTO upload_sessions (
         file_id, owner_user_id, tenant_id, upload_url, storage_key, status, expires_at
       )
       VALUES ($1, $2, $3, $4, $5, 'OPEN', $6)
       RETURNING id, status, expires_at`,
      [fileId, identity.userId, identity.tenantId, uploadUrl, storageKey, expiresAt],
    );

    return {
      sessionId: sessionRes.rows[0].id,
      file: this.toFileDto(fileRes.rows[0]),
      uploadUrl,
      storageMode: this.storage.mode,
      expiresAt: sessionRes.rows[0].expires_at,
    };
  }

  async completeUpload(fileId: string, dto: CompleteUploadDto, identity: RequestIdentity) {
    const existing = await this.findActiveFileOrThrow(fileId, identity.tenantId);

    const updatedRes = await this.db.query<FileRecord>(
      `UPDATE files
       SET status = 'READY',
           size_bytes = COALESCE($2, size_bytes),
           checksum = COALESCE($3, checksum),
           updated_at = NOW()
       WHERE id = $1
       RETURNING *`,
      [fileId, dto.sizeBytes ?? null, dto.checksum ?? null],
    );

    await this.db.query(
      `UPDATE upload_sessions
       SET status = 'COMPLETED', completed_at = NOW()
       WHERE file_id = $1 AND status = 'OPEN'`,
      [fileId],
    );

    const versionCountRes = await this.db.query<{ max_v: number | null }>(
      'SELECT MAX(version_number) AS max_v FROM file_versions WHERE file_id = $1',
      [fileId],
    );
    const nextVersion = (versionCountRes.rows[0]?.max_v ?? 0) + 1;

    await this.db.query(
      `INSERT INTO file_versions (file_id, version_number, storage_key, size_bytes, checksum)
       VALUES ($1, $2, $3, $4, $5)`,
      [
        fileId,
        nextVersion,
        existing.storage_key,
        dto.sizeBytes ?? Number(existing.size_bytes),
        dto.checksum ?? existing.checksum,
      ],
    );

    return {
      file: this.toFileDto(updatedRes.rows[0]),
      version: nextVersion,
    };
  }

  async listFiles(identity: RequestIdentity, limit = 50, offset = 0) {
    const [itemsRes, countRes] = await Promise.all([
      this.db.query<FileRecord>(
        `SELECT * FROM files
         WHERE tenant_id = $1 AND deleted_at IS NULL
         ORDER BY created_at DESC
         LIMIT $2 OFFSET $3`,
        [identity.tenantId, limit, offset],
      ),
      this.db.query<{ total: string }>(
        `SELECT COUNT(*)::text AS total FROM files
         WHERE tenant_id = $1 AND deleted_at IS NULL`,
        [identity.tenantId],
      ),
    ]);

    return {
      items: itemsRes.rows.map((row) => this.toFileDto(row)),
      total: Number(countRes.rows[0]?.total ?? 0),
      limit,
      offset,
    };
  }

  async getFile(fileId: string, identity: RequestIdentity) {
    const file = await this.findActiveFileOrThrow(fileId, identity.tenantId);
    const versionsRes = await this.db.query<FileVersionRecord>(
      `SELECT * FROM file_versions
       WHERE file_id = $1
       ORDER BY version_number DESC`,
      [fileId],
    );

    return {
      ...this.toFileDto(file),
      versions: versionsRes.rows.map((v) => ({
        id: v.id,
        versionNumber: v.version_number,
        sizeBytes: Number(v.size_bytes),
        checksum: v.checksum,
        createdAt: v.created_at,
      })),
    };
  }

  async getDownloadUrl(fileId: string, identity: RequestIdentity) {
    const file = await this.findActiveFileOrThrow(fileId, identity.tenantId);
    const { downloadUrl, expiresAt } = await this.storage.createPresignedDownloadUrl(
      file.id,
      file.storage_key,
      file.filename,
    );

    return {
      fileId: file.id,
      filename: file.filename,
      mimeType: file.mime_type,
      downloadUrl,
      storageMode: this.storage.mode,
      expiresAt,
    };
  }

  async deleteFile(fileId: string, identity: RequestIdentity) {
    const file = await this.findActiveFileOrThrow(fileId, identity.tenantId);

    await this.db.query(
      'UPDATE files SET deleted_at = NOW(), status = $2, updated_at = NOW() WHERE id = $1',
      [fileId, 'DELETED'],
    );

    await this.storage.deleteObject(file.storage_key);

    return { deleted: true, id: fileId };
  }

  async handleLocalUpload(fileId: string, buffer: Buffer) {
    const res = await this.db.query<FileRecord>(
      'SELECT * FROM files WHERE id = $1 AND deleted_at IS NULL LIMIT 1',
      [fileId],
    );
    const file = res.rows[0];
    if (!file) {
      throw new NotFoundException('File not found');
    }

    const bytesWritten = await this.storage.writeLocalObject(file.storage_key, buffer);
    await this.db.query('UPDATE files SET size_bytes = $2, updated_at = NOW() WHERE id = $1', [
      fileId,
      bytesWritten,
    ]);

    return { fileId, bytesWritten };
  }

  async getLocalDownloadFile(fileId: string): Promise<{
    filePath: string;
    filename: string;
    mimeType: string;
  }> {
    const res = await this.db.query<FileRecord>(
      'SELECT * FROM files WHERE id = $1 AND deleted_at IS NULL LIMIT 1',
      [fileId],
    );
    const file = res.rows[0];
    if (!file) {
      throw new NotFoundException('File not found');
    }

    const filePath = this.storage.resolveLocalPath(file.storage_key);
    if (!fs.existsSync(filePath)) {
      throw new NotFoundException('File bytes not found in local storage');
    }

    return { filePath, filename: file.filename, mimeType: file.mime_type };
  }

  private async findActiveFileOrThrow(fileId: string, tenantId: string): Promise<FileRecord> {
    const res = await this.db.query<FileRecord>(
      `SELECT * FROM files
       WHERE id = $1 AND tenant_id = $2 AND deleted_at IS NULL
       LIMIT 1`,
      [fileId, tenantId],
    );
    const file = res.rows[0];
    if (!file) {
      throw new NotFoundException(`File ${fileId} not found`);
    }
    return file;
  }

  private toFileDto(file: FileRecord) {
    return {
      id: file.id,
      ownerUserId: file.owner_user_id,
      tenantId: file.tenant_id,
      filename: file.filename,
      mimeType: file.mime_type,
      sizeBytes: Number(file.size_bytes),
      storageKey: file.storage_key,
      bucket: file.bucket,
      status: file.status,
      checksum: file.checksum,
      metadata: file.metadata,
      createdAt: file.created_at,
      updatedAt: file.updated_at,
    };
  }
}
