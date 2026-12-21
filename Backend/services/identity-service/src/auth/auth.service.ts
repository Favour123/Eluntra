import {
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { randomBytes, randomUUID } from 'crypto';
import * as jwt from 'jsonwebtoken';
import { DatabaseService } from '../database/database.service';
import { LoginDto, RegisterDto } from './dto/auth.dto';
import { hashPassword, sha256, verifyPassword } from './password.util';

export interface UserRecord {
  id: string;
  email: string;
  password_hash: string;
  full_name: string;
  tenant_id: string;
  role: string;
  is_active: boolean;
  email_verified: boolean;
  created_at: Date;
  updated_at: Date;
}

export interface PublicUser {
  id: string;
  email: string;
  fullName: string;
  tenantId: string;
  role: string;
  emailVerified: boolean;
  createdAt: Date;
}

export interface AuthResponse {
  user: PublicUser;
  accessToken: string;
  refreshToken: string;
  expiresIn: string;
}

interface SessionMetadata {
  userAgent?: string;
  ipAddress?: string;
}

@Injectable()
export class AuthService {
  private readonly jwtSecret =
    process.env.JWT_SECRET || 'eluntra-dev-jwt-secret-change-in-production';
  private readonly accessExpiresIn = process.env.JWT_ACCESS_EXPIRES_IN || '15m';
  private readonly refreshExpiresDays = Number(process.env.JWT_REFRESH_EXPIRES_DAYS || 7);

  constructor(private readonly db: DatabaseService) {}

  async register(dto: RegisterDto, meta: SessionMetadata): Promise<AuthResponse> {
    const normalizedEmail = dto.email.trim().toLowerCase();
    const existing = await this.db.query<{ id: string }>(
      'SELECT id FROM users WHERE email = $1 LIMIT 1',
      [normalizedEmail],
    );
    if (existing.rows.length > 0) {
      throw new ConflictException('An account with this email already exists');
    }

    const passwordHash = await hashPassword(dto.password);
    const tenantId = dto.tenantId || randomUUID();
    const fullName = dto.fullName?.trim() || '';

    const inserted = await this.db.query<UserRecord>(
      `INSERT INTO users (email, password_hash, full_name, tenant_id, role)
       VALUES ($1, $2, $3, $4, 'user')
       RETURNING *`,
      [normalizedEmail, passwordHash, fullName, tenantId],
    );

    const user = inserted.rows[0];
    return this.issueSessionTokens(user, meta);
  }

  async login(dto: LoginDto, meta: SessionMetadata): Promise<AuthResponse> {
    const normalizedEmail = dto.email.trim().toLowerCase();
    const result = await this.db.query<UserRecord>(
      'SELECT * FROM users WHERE email = $1 LIMIT 1',
      [normalizedEmail],
    );

    const user = result.rows[0];
    if (!user || !user.is_active) {
      throw new UnauthorizedException('Invalid email or password');
    }

    const valid = await verifyPassword(dto.password, user.password_hash);
    if (!valid) {
      throw new UnauthorizedException('Invalid email or password');
    }

    return this.issueSessionTokens(user, meta);
  }

  async refresh(refreshToken: string, meta: SessionMetadata): Promise<AuthResponse> {
    const tokenHash = sha256(refreshToken);
    const sessionRes = await this.db.query<{
      id: string;
      user_id: string;
      expires_at: Date;
      revoked_at: Date | null;
    }>(
      `SELECT id, user_id, expires_at, revoked_at
       FROM sessions
       WHERE refresh_token_hash = $1
       LIMIT 1`,
      [tokenHash],
    );

    const session = sessionRes.rows[0];
    if (!session || session.revoked_at || new Date(session.expires_at) <= new Date()) {
      throw new UnauthorizedException('Refresh token is invalid or expired');
    }

    // Revoke the used refresh token (rotation)
    await this.db.query('UPDATE sessions SET revoked_at = NOW() WHERE id = $1', [session.id]);

    const userRes = await this.db.query<UserRecord>(
      'SELECT * FROM users WHERE id = $1 AND is_active = TRUE LIMIT 1',
      [session.user_id],
    );
    const user = userRes.rows[0];
    if (!user) {
      throw new UnauthorizedException('User account is inactive or missing');
    }

    return this.issueSessionTokens(user, meta);
  }

  async logout(refreshToken?: string, userId?: string): Promise<{ revoked: boolean }> {
    if (refreshToken) {
      const tokenHash = sha256(refreshToken);
      await this.db.query(
        'UPDATE sessions SET revoked_at = NOW() WHERE refresh_token_hash = $1 AND revoked_at IS NULL',
        [tokenHash],
      );
      return { revoked: true };
    }

    if (userId) {
      await this.db.query(
        'UPDATE sessions SET revoked_at = NOW() WHERE user_id = $1 AND revoked_at IS NULL',
        [userId],
      );
      return { revoked: true };
    }

    return { revoked: false };
  }

  async getMe(userIdFromHeader?: string, authHeader?: string): Promise<PublicUser> {
    let userId = userIdFromHeader;

    if (!userId && authHeader?.toLowerCase().startsWith('bearer ')) {
      const token = authHeader.slice(7).trim();
      try {
        const decoded = jwt.verify(token, this.jwtSecret) as { sub?: string; userId?: string };
        userId = decoded.sub || decoded.userId;
      } catch {
        throw new UnauthorizedException('Invalid or expired access token');
      }
    }

    if (!userId) {
      throw new UnauthorizedException('Authentication required');
    }

    const result = await this.db.query<UserRecord>(
      'SELECT * FROM users WHERE id = $1 AND is_active = TRUE LIMIT 1',
      [userId],
    );
    const user = result.rows[0];
    if (!user) {
      throw new NotFoundException('User not found');
    }

    return this.toPublicUser(user);
  }

  private async issueSessionTokens(
    user: UserRecord,
    meta: SessionMetadata,
  ): Promise<AuthResponse> {
    const accessToken = jwt.sign(
      {
        sub: user.id,
        tenantId: user.tenant_id,
        email: user.email,
        role: user.role,
        type: 'access',
      },
      this.jwtSecret,
      { expiresIn: this.accessExpiresIn as jwt.SignOptions['expiresIn'] },
    );

    const refreshToken = randomBytes(48).toString('base64url');
    const refreshTokenHash = sha256(refreshToken);
    const expiresAt = new Date(Date.now() + this.refreshExpiresDays * 24 * 60 * 60 * 1000);

    await this.db.query(
      `INSERT INTO sessions (user_id, refresh_token_hash, user_agent, ip_address, expires_at)
       VALUES ($1, $2, $3, $4, $5)`,
      [user.id, refreshTokenHash, meta.userAgent || null, meta.ipAddress || null, expiresAt],
    );

    return {
      user: this.toPublicUser(user),
      accessToken,
      refreshToken,
      expiresIn: this.accessExpiresIn,
    };
  }

  private toPublicUser(user: UserRecord): PublicUser {
    return {
      id: user.id,
      email: user.email,
      fullName: user.full_name,
      tenantId: user.tenant_id,
      role: user.role,
      emailVerified: user.email_verified,
      createdAt: user.created_at,
    };
  }
}
