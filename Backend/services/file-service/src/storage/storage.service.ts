import { Injectable, Logger } from '@nestjs/common';
import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import * as fs from 'fs';
import * as path from 'path';

export type StorageBackendMode = 's3' | 'local';

@Injectable()
export class StorageService {
  private readonly logger = new Logger(StorageService.name);
  private readonly s3Client: S3Client | null;
  private readonly bucket: string;
  private readonly expiresInSeconds: number;
  private readonly localDir: string;
  private readonly publicBaseUrl: string;
  readonly mode: StorageBackendMode;

  constructor() {
    this.bucket = process.env.S3_BUCKET || 'eluntra-files';
    this.expiresInSeconds = Number(process.env.PRESIGNED_URL_EXPIRES_SECONDS || 900);
    this.localDir = process.env.LOCAL_STORAGE_DIR || '/tmp/eluntra-files';
    this.publicBaseUrl =
      process.env.PUBLIC_FILE_SERVICE_URL || `http://localhost:${process.env.PORT || 4002}`;

    const accessKeyId = process.env.S3_ACCESS_KEY_ID || process.env.R2_ACCESS_KEY_ID;
    const secretAccessKey = process.env.S3_SECRET_ACCESS_KEY || process.env.R2_SECRET_ACCESS_KEY;
    const endpoint = process.env.S3_ENDPOINT || process.env.R2_ENDPOINT;

    if (accessKeyId && secretAccessKey) {
      this.s3Client = new S3Client({
        region: process.env.S3_REGION || 'us-east-1',
        endpoint: endpoint || undefined,
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== 'false',
        credentials: { accessKeyId, secretAccessKey },
      });
      this.mode = 's3';
      this.logger.log(`Object storage initialized in S3/R2/MinIO mode (bucket=${this.bucket})`);
    } else {
      this.s3Client = null;
      this.mode = 'local';
      fs.mkdirSync(this.localDir, { recursive: true });
      this.logger.warn(
        `S3 credentials not configured; using local disk fallback at ${this.localDir}`,
      );
    }
  }

  getBucketName(): string {
    return this.mode === 's3' ? this.bucket : 'local-disk';
  }

  async createPresignedUploadUrl(
    fileId: string,
    storageKey: string,
    mimeType: string,
  ): Promise<{ uploadUrl: string; expiresAt: Date }> {
    const expiresAt = new Date(Date.now() + this.expiresInSeconds * 1000);

    if (this.s3Client) {
      const command = new PutObjectCommand({
        Bucket: this.bucket,
        Key: storageKey,
        ContentType: mimeType,
      });
      const uploadUrl = await getSignedUrl(this.s3Client, command, {
        expiresIn: this.expiresInSeconds,
      });
      return { uploadUrl, expiresAt };
    }

    return {
      uploadUrl: `${this.publicBaseUrl}/files/local-upload/${fileId}`,
      expiresAt,
    };
  }

  async createPresignedDownloadUrl(
    fileId: string,
    storageKey: string,
    filename: string,
  ): Promise<{ downloadUrl: string; expiresAt: Date }> {
    const expiresAt = new Date(Date.now() + this.expiresInSeconds * 1000);

    if (this.s3Client) {
      const command = new GetObjectCommand({
        Bucket: this.bucket,
        Key: storageKey,
        ResponseContentDisposition: `attachment; filename="${filename.replace(/"/g, '')}"`,
      });
      const downloadUrl = await getSignedUrl(this.s3Client, command, {
        expiresIn: this.expiresInSeconds,
      });
      return { downloadUrl, expiresAt };
    }

    return {
      downloadUrl: `${this.publicBaseUrl}/files/local-download/${fileId}`,
      expiresAt,
    };
  }

  async deleteObject(storageKey: string): Promise<void> {
    if (this.s3Client) {
      try {
        await this.s3Client.send(
          new DeleteObjectCommand({
            Bucket: this.bucket,
            Key: storageKey,
          }),
        );
      } catch (err) {
        const message = err instanceof Error ? err.message : String(err);
        this.logger.warn(`Failed to delete S3 object ${storageKey}: ${message}`);
      }
      return;
    }

    const fullPath = this.resolveLocalPath(storageKey);
    if (fs.existsSync(fullPath)) {
      fs.unlinkSync(fullPath);
    }
  }

  resolveLocalPath(storageKey: string): string {
    const safeKey = storageKey.replace(/\.\./g, '_');
    return path.join(this.localDir, safeKey);
  }

  async writeLocalObject(storageKey: string, data: Buffer): Promise<number> {
    const fullPath = this.resolveLocalPath(storageKey);
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    await fs.promises.writeFile(fullPath, data);
    return data.length;
  }
}
