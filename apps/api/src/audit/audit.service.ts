import { Injectable } from '@nestjs/common';
import { PrismaService } from '../shared/prisma.service';

@Injectable()
export class AuditService {
  constructor(private prisma: PrismaService) {}

  async log(props: {
    actorId?: string;
    action: string;
    resource: string;
    resourceId?: string;
    beforeState?: string;
    afterState?: string;
    meta?: Record<string, unknown>;
    ip?: string;
  }) {
    return this.prisma.auditTrail.create({
      data: {
        actorId: props.actorId,
        action: props.action,
        resource: props.resource,
        resourceId: props.resourceId,
        beforeState: props.beforeState,
        afterState: props.afterState,
        meta: props.meta as any,
        ip: props.ip,
      },
    });
  }
}
