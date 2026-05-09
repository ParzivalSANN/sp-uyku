'use client';

import { useState, useCallback } from 'react';

interface FormWizardProps {
  steps: { id: string; title: string; content: React.ReactNode }[];
  onSaveDraft: (payload: Record<string, unknown>) => void;
  onPreview: () => void;
  onSubmit: () => void;
}

export function FormWizard({ steps, onSaveDraft, onPreview, onSubmit }: FormWizardProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, unknown>>({});

  const updateAnswer = useCallback((key: string, value: unknown) => {
    setAnswers((prev) => {
      const next = { ...prev, [key]: value };
      // Debounced draft save in real usage
      return next;
    });
  }, []);

  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: 24 }}>
      <div style={{ marginBottom: 24 }}>
        <h2>{steps[currentStep].title}</h2>
        <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
          {steps.map((s, idx) => (
            <div
              key={s.id}
              style={{
                padding: '6px 12px',
                borderRadius: 4,
                background: idx === currentStep ? '#2563eb' : '#e5e7eb',
                color: idx === currentStep ? '#fff' : '#111',
              }}
            >
              {idx + 1}. {s.title}
            </div>
          ))}
        </div>
      </div>

      <div style={{ minHeight: 240, border: '1px solid #e5e7eb', borderRadius: 8, padding: 16 }}>
        {steps[currentStep].content}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 24 }}>
        <button
          disabled={currentStep === 0}
          onClick={() => setCurrentStep((p) => p - 1)}
        >
          Geri
        </button>
        <div style={{ display: 'flex', gap: 12 }}>
          <button onClick={() => onSaveDraft(answers)}>Taslak Kaydet</button>
          {currentStep < steps.length - 1 ? (
            <button onClick={() => setCurrentStep((p) => p + 1)}>İleri</button>
          ) : (
            <>
              <button onClick={onPreview}>Önizleme</button>
              <button onClick={onSubmit}>Gönder</button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
