import { Injectable } from '@nestjs/common';
import { PrismaService } from '../shared/prisma.service';

@Injectable()
export class ServiceRecordService {
  constructor(private prisma: PrismaService) {}

  async create(childId: string, serviceType: string) {
    return this.prisma.serviceRecord.create({
      data: { childId, serviceType, journeyState: 'started', paymentState: 'pending' },
    });
  }

  async listByParent(parentId: string) {
    return this.prisma.serviceRecord.findMany({
      where: { child: { parentId } },
      include: { child: true, formSessions: true, caseRecord: true },
      orderBy: { createdAt: 'desc' },
    });
  }
}
