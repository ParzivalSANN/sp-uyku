import { Injectable } from '@nestjs/common';
import { PrismaService } from '../shared/prisma.service';

@Injectable()
export class NotificationService {
  constructor(private prisma: PrismaService) {}

  async queue(data: {
    recipient: string;
    channel: 'email' | 'sms';
    type: string;
    payload?: Record<string, unknown>;
    userId?: string;
  }) {
    return this.prisma.notificationEvent.create({
      data: {
        ...data,
        state: 'queued',
      } as any,
    });
  }
}
