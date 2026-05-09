import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../shared/prisma.service';
import { RedisService } from '../shared/redis.service';
import * as bcrypt from 'bcrypt';
import {
  RegisterInput,
  LoginInput,
  OtpRequestInput,
  OtpVerifyInput,
} from '@sp-uyku/shared-types';

@Injectable()
export class IdentityService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private redis: RedisService,
    private config: ConfigService,
  ) {}

  async register(dto: RegisterInput) {
    const existing = await this.prisma.userAccount.findUnique({
      where: { email: dto.email },
    });
    if (existing) {
      throw new ConflictException('Bu e-posta adresi zaten kayıtlı.');
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const user = await this.prisma.userAccount.create({
      data: {
        email: dto.email,
        passwordHash,
        roles: [dto.role],
        consentRecords: { kvkk: true, date: new Date().toISOString() },
      },
    });

    const tokens = await this.issueTokens(user.id, user.roles);
    return { user: { id: user.id, email: user.email, roles: user.roles }, ...tokens };
  }

  async login(dto: LoginInput) {
    const user = await this.prisma.userAccount.findUnique({
      where: { email: dto.email },
    });
    if (!user || !user.passwordHash) {
      throw new UnauthorizedException('E-posta veya şifre hatalı.');
    }

    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('E-posta veya şifre hatalı.');
    }

    const tokens = await this.issueTokens(user.id, user.roles);
    return { user: { id: user.id, email: user.email, roles: user.roles }, ...tokens };
  }

  async requestMagicLink(dto: OtpRequestInput) {
    const user = await this.prisma.userAccount.findUnique({
      where: { email: dto.email },
    });
    if (!user) {
      // Leak no info
      return { message: 'Eğer kayıtlıysanız bir bağlantı gönderildi.' };
    }

    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const key = `otp:${dto.email}`;
    const attemptsKey = `otp_attempts:${dto.email}`;

    await this.redis.setex(key, 600, otp); // 10 dk
    await this.redis.setex(attemptsKey, 600, '0');

    // In real prod: send email/SMS via notification module
    return { message: 'OTP talebi alındı.', devOtp: otp };
  }

  async verifyMagicLink(dto: OtpVerifyInput) {
    const key = `otp:${dto.email}`;
    const attemptsKey = `otp_attempts:${dto.email}`;
    const stored = await this.redis.get(key);
    if (!stored) {
      throw new UnauthorizedException('Token geçersiz veya süresi dolmuş.');
    }

    const attempts = parseInt((await this.redis.get(attemptsKey)) || '0', 10);
    if (attempts >= 3) {
      await this.redis.del(key);
      await this.redis.del(attemptsKey);
      throw new UnauthorizedException('Çok fazla deneme. Yeni OTP talep ediniz.');
    }

    if (stored !== dto.token) {
      await this.redis.incr(attemptsKey);
      throw new UnauthorizedException('Token geçersiz.');
    }

    await this.redis.del(key);
    await this.redis.del(attemptsKey);

    const user = await this.prisma.userAccount.findUnique({
      where: { email: dto.email },
    });
    if (!user) {
      throw new UnauthorizedException('Kullanıcı bulunamadı.');
    }

    const tokens = await this.issueTokens(user.id, user.roles);
    return { user: { id: user.id, email: user.email, roles: user.roles }, ...tokens };
  }

  async me(userId: string) {
    const user = await this.prisma.userAccount.findUnique({
      where: { id: userId },
      select: { id: true, email: true, roles: true },
    });
    if (!user) {
      throw new UnauthorizedException('Kullanıcı bulunamadı.');
    }
    return user;
  }

  async refreshToken(token: string) {
    const stored = await this.prisma.refreshToken.findUnique({
      where: { token },
      include: { user: true },
    });
    if (!stored || stored.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token geçersiz.');
    }
    return this.issueTokens(stored.user.id, stored.user.roles);
  }

  private async issueTokens(userId: string, roles: string[]) {
    const payload = { sub: userId, roles };
    const accessToken = this.jwt.sign(payload);
    const refreshToken = this.jwt.sign(payload, {
      secret: this.config.get('JWT_REFRESH_SECRET') || 'refresh-secret',
      expiresIn: '7d',
    });

    await this.prisma.refreshToken.create({
      data: {
        token: refreshToken,
        userId,
        expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
      },
    });

    return { accessToken, refreshToken };
  }
}
