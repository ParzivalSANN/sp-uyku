import { Injectable } from '@nestjs/common';
import { AiBoundaryGate } from './ai-boundary-gate.service';

@Injectable()
export class AiPreCheckService {
  constructor(private gate: AiBoundaryGate) {}

  async runPreCheck(normalizedSnapshot: Record<string, unknown>): Promise<{
    missingFields: string[];
    contradictions: string[];
    redFlags: string[];
    draftComment: string;
    boundaryOk: boolean;
  }> {
    // In MVP: mock structured analysis + boundary check
    const draftComment = 'Eksik alanlar ve çelişkiler uzman değerlendirmesine sunulmuştur.';
    const regex = this.gate.regexGate(draftComment);
    const boundaryOk = regex.ok;

    if (!boundaryOk) {
      // Would discard and fallback
    }

    return {
      missingFields: [],
      contradictions: [],
      redFlags: [],
      draftComment,
      boundaryOk,
    };
  }
}
