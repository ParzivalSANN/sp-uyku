import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../shared/prisma.service';

@Injectable()
export class FormEngineService {
  constructor(private prisma: PrismaService) {}

  async listQuestions() {
    return this.prisma.masterQuestionBank.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async createQuestion(data: {
    questionText: string;
    type: string;
    options?: any;
    validationRules?: any;
    ageRelevance?: string[];
    category?: string;
  }) {
    return this.prisma.masterQuestionBank.create({ data });
  }

  async listTemplates() {
    return this.prisma.formTemplate.findMany({
      include: { versions: { orderBy: { semver: 'desc' } } },
    });
  }

  async createTemplate(type: string) {
    return this.prisma.formTemplate.create({ data: { type } });
  }

  async publishVersion(templateId: string, data: {
    semver: string;
    ageVariants: string[];
    questionsRef: string[];
  }) {
    const version = await this.prisma.formVersion.create({
      data: {
        templateId,
        semver: data.semver,
        ageVariants: data.ageVariants,
        questionsRef: data.questionsRef,
        publishedAt: new Date(),
        isLocked: true,
      },
    });
    await this.prisma.formTemplate.update({
      where: { id: templateId },
      data: { currentPublishedVersion: version.id },
    });
    return version;
  }

  async deriveAgeVariant(birthDate: Date): Promise<string> {
    const now = new Date();
    const months = (now.getFullYear() - birthDate.getFullYear()) * 12 + (now.getMonth() - birthDate.getMonth());
    if (months <= 3) return '0-3m';
    if (months <= 6) return '4-6m';
    if (months <= 12) return '7-12m';
    const years = Math.floor(months / 12);
    if (years < 3) return '1-3y';
    if (years < 6) return '3-6y';
    return '6+y';
  }

  async createFormSession(serviceRecordId: string, templateVersionId: string, birthDate: Date) {
    const ageVariant = await this.deriveAgeVariant(birthDate);
    return this.prisma.formSession.create({
      data: {
        serviceRecordId,
        templateVersionId,
        ageVariant,
        state: 'draft',
        draftPayload: {},
      },
    });
  }

  async updateDraft(formSessionId: string, payload: Record<string, unknown>, userId: string) {
    const session = await this.prisma.formSession.findUnique({
      where: { id: formSessionId },
      include: { serviceRecord: { include: { child: true } } },
    });
    if (!session) throw new NotFoundException('Form oturumu bulunamadı.');
    if (session.serviceRecord.child.parentId !== userId) {
      throw new ForbiddenException('Bu form oturumuna erişiminiz yok.');
    }
    if (session.state !== 'draft' && session.state !== 'preview') {
      throw new ForbiddenException('Bu oturum düzenlenemez durumda.');
    }

    return this.prisma.formSession.update({
      where: { id: formSessionId },
      data: {
        draftPayload: payload as any,
        state: 'draft',
      },
    });
  }

  async submitToPreview(formSessionId: string, userId: string) {
    const session = await this.prisma.formSession.findUnique({
      where: { id: formSessionId },
      include: { serviceRecord: { include: { child: true } } },
    });
    if (!session) throw new NotFoundException('Form oturumu bulunamadı.');
    if (session.serviceRecord.child.parentId !== userId) {
      throw new ForbiddenException('Bu form oturumuna erişiminiz yok.');
    }
    if (session.state !== 'draft') {
      throw new ForbiddenException('Sadece taslak durumundan önizlemeye geçilebilir.');
    }
    return this.prisma.formSession.update({
      where: { id: formSessionId },
      data: { state: 'preview' },
    });
  }
}
