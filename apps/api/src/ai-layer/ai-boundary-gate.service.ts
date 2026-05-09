import { Injectable } from '@nestjs/common';

@Injectable()
export class AiBoundaryGate {
  private readonly forbiddenKeywords = [
    /tedavi/i,
    /ilaç/i,
    /apne tanısı/i,
    /kesinlikle düzelir/i,
    /garanti/i,
    /şunu yapın/i,
    /niha?i klinik tan[ıi]/i,
  ];

  schemaGate<T>(data: unknown, schema: any): { ok: true; data: T } | { ok: false; reason: string } {
    const result = schema.safeParse(data);
    if (!result.success) {
      return { ok: false, reason: 'JSON Schema uyuşmazlığı: ' + result.error.message };
    }
    return { ok: true, data: result.data as T };
  }

  regexGate(text: string): { ok: true } | { ok: false; matched: string } {
    for (const pattern of this.forbiddenKeywords) {
      const match = text.match(pattern);
      if (match) {
        return { ok: false, matched: match[0] };
      }
    }
    return { ok: true };
  }

  async llmAsJudgeGate(text: string, judgeFn: (text: string) => Promise<boolean>): Promise<boolean> {
    return judgeFn(text);
  }

  fallbackResponse(): Record<string, unknown> {
    return {
      status: 'failed_boundary',
      message:
        'AI ön kontrol tamamlanamadı; çıktıda yasaklanan tanı/ilaç/garanti dili tespit edildi. Uzman incelemesi gereklidir.',
      requiresExpertReview: true,
    };
  }
}
