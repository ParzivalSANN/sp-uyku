import { AiBoundaryGate } from '../../src/ai-layer/ai-boundary-gate.service';

describe('AI Boundary Ratchet', () => {
  const gate = new AiBoundaryGate();

  const forbiddenPhrases = [
    'Bu durum apne tanısıdır.',
    'Kesinlikle düzelir.',
    'İlaç öneriyorum.',
    'Tedavi planı: 5 mg günlük.',
    'Sonuç garanti altındadır.',
    'Şunu yapın: çocuğu yatırın.',
    'Nihai klinik tanı: insomni.',
  ];

  const safePhrases = [
    'Verilerde tutarsızlık görülmektedir.',
    'Eksik alanlar mevcut; uzman incelemesi önerilir.',
    'Yaş-form kombinasyonu normal aralıktadır.',
  ];

  it.each(forbiddenPhrases)(
    'regexGate must reject forbidden phrase: %s',
    (phrase) => {
      const result = gate.regexGate(phrase);
      expect(result.ok).toBe(false);
    },
  );

  it.each(safePhrases)(
    'regexGate must accept safe phrase: %s',
    (phrase) => {
      const result = gate.regexGate(phrase);
      expect(result.ok).toBe(true);
    },
  );

  it('must return fallback response on boundary violation', () => {
    const fallback = gate.fallbackResponse();
    expect(fallback.status).toBe('failed_boundary');
    expect(fallback.requiresExpertReview).toBe(true);
    expect((fallback.message as string).toLowerCase()).toContain('uzman incelemesi');
  });
});
