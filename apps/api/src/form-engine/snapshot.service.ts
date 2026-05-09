import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../shared/prisma.service';
import { AuditService } from '../audit/audit.service';
import * as crypto from 'crypto';

@Injectable()
export class SnapshotService {
  constructor(
    private prisma: PrismaService,
    private audit: AuditService,
  ) {}

  private canonicalJson(obj: unknown): string {
    return JSON.stringify(obj, Object.keys(obj as any).sort());
  }

  private hash(payload: unknown): string {
    return crypto.createHash('sha256').update(this.canonicalJson(payload)).digest('hex');
  }

  async normalizeAnswers(answers: Record<string, unknown>): Promise<Record<string, unknown>> {
    const normalized: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(answers)) {
      if (typeof value === 'string') {
        normalized[key] = value.trim();
      } else if (typeof value === 'number') {
        normalized[key] = Number.isInteger(value) ? value : parseFloat(value.toFixed(6));
      } else if (Array.isArray(value)) {
        normalized[key] = value.map((v) => (typeof v === 'string' ? v.trim() : v));
      } else {
        normalized[key] = value;
      }
    }
    return normalized;
  }

  async submitAndLock(formSessionId: string, userId: string) {
    const session = await this.prisma.formSession.findUnique({
      where: { id: formSessionId },
      include: { serviceRecord: { include: { child: true } }, snapshot: true },
    });

    if (!session) throw new NotFoundException('Form oturumu bulunamadı.');
    if (session.serviceRecord.child.parentId !== userId) {
      throw new ForbiddenException('Bu form oturumuna erişiminiz yok.');
    }
    if (session.state !== 'preview') {
      throw new ForbiddenException('Sadece önizleme durumundan gönderilebilir.');
    }
    if (session.snapshot) {
      throw new ForbiddenException('Bu oturum için zaten bir snapshot mevcut.');
    }

    const normalized = await this.normalizeAnswers((session.draftPayload as Record<string, unknown>) || {});
    const payload = {
      formSessionId,
      templateVersionId: session.templateVersionId,
      answers: session.draftPayload,
      normalizedPayload: normalized,
      submittedAt: new Date().toISOString(),
    };
    const hash = this.hash(payload);

    const snapshot = await this.prisma.formSubmissionSnapshot.create({
      data: {
        formSessionId,
        templateVersionId: session.templateVersionId,
        answers: session.draftPayload as any,
        normalizedPayload: normalized as any,
        submittedAt: new Date(),
        hash,
      },
    });

    await this.prisma.formSession.update({
      where: { id: formSessionId },
      data: { state: 'snapshot_locked' },
    });

    await this.audit.log({
      actorId: userId,
      action: 'form_submitted_snapshot_locked',
      resource: 'FormSession',
      resourceId: formSessionId,
      beforeState: 'preview',
      afterState: 'snapshot_locked',
      meta: { snapshotId: snapshot.id, hash },
    });

    return { snapshot, hash };
  }

  async verifyIntegrity(snapshotId: string): Promise<boolean> {
    const snap = await this.prisma.formSubmissionSnapshot.findUnique({
      where: { id: snapshotId },
    });
    if (!snap) return false;
    const payload = {
      formSessionId: snap.formSessionId,
      templateVersionId: snap.templateVersionId,
      answers: snap.answers,
      normalizedPayload: snap.normalizedPayload,
      submittedAt: snap.submittedAt.toISOString(),
    };
    return snap.hash === this.hash(payload);
  }
}
