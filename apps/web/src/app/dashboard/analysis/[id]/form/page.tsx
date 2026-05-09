'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import { ArrowLeft, Save, Send } from 'lucide-react';

interface Question {
  id: string;
  questionText: string;
  type: string;
  options?: string[] | null;
}

interface FormState {
  serviceRecordId: string;
  templateVersionId: string;
  ageVariant: string;
  answers: Record<string, any>;
}

export default function FormPage({ params }: { params: { id: string } }) {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  useEffect(() => {
    apiClient
      .get<Question[]>(`/form-engine/services/${params.id}/questions`)
      .then((q) => {
        setQuestions(q);
        const saved = localStorage.getItem(`draft_${params.id}`);
        if (saved) {
          try {
            setAnswers(JSON.parse(saved));
          } catch {}
        }
      })
      .catch(() => toast.error('Sorular yüklenemedi.'))
      .finally(() => setLoading(false));
  }, [params.id]);

  useEffect(() => {
    if (Object.keys(answers).length > 0) {
      localStorage.setItem(`draft_${params.id}`, JSON.stringify(answers));
    }
  }, [answers, params.id]);

  const progress = questions.length > 0 ? Math.round((Object.keys(answers).length / questions.length) * 100) : 0;

  const handleSaveDraft = async () => {
    setSaving(true);
    try {
      await apiClient.patch(`/form-engine/services/${params.id}/draft`, { answers });
      toast.success('Taslak kaydedildi.');
    } catch (e: any) {
      toast.error(e.message || 'Hata oluştu.');
    } finally {
      setSaving(false);
    }
  };

  const handleSubmit = async () => {
    if (Object.keys(answers).length < questions.length) {
      toast.error('Lütfen tüm soruları cevaplayın.');
      return;
    }
    setSubmitting(true);
    try {
      await apiClient.post(`/form-engine/services/${params.id}/submit`, { answers });
      localStorage.removeItem(`draft_${params.id}`);
      toast.success('Form gönderildi! Rapor hazırlandığında bildirim alacaksınız.');
      router.push('/dashboard');
    } catch (e: any) {
      toast.error(e.message || 'Hata oluştu.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-2xl space-y-4">
        <div className="h-8 w-48 bg-slate-100 rounded animate-pulse" />
        {[1, 2, 3].map((i) => (
          <div key={i} className="h-32 bg-slate-100 rounded animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div className="max-w-2xl space-y-6">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/dashboard" className="flex items-center gap-1 text-slate-600">
          <ArrowLeft className="h-4 w-4" /> Panele Dön
        </Link>
      </Button>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Uyku Analiz Formu</h1>
        <p className="text-slate-500">Çocuğunuzun uyku alışkanlıkları hakkında bilgi verin.</p>
      </div>
      <div className="flex items-center gap-3">
        <Progress value={progress} className="flex-1" />
        <span className="text-xs text-slate-500 w-12 text-right">{progress}%</span>
      </div>

      <div className="space-y-4">
        {questions.map((q, idx) => (
          <Card key={q.id}>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-slate-900">
                <Badge variant="secondary" className="mr-2">{idx + 1}</Badge>
                {q.questionText}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {q.type === 'single_choice' && q.options ? (
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                      className={`border rounded-md px-3 py-2 text-sm transition-colors ${
                        answers[q.id] === opt ? 'border-sky-500 bg-sky-50 text-sky-800' : 'hover:bg-slate-50'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              ) : q.type === 'multi_choice' && q.options ? (
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt) => {
                    const selected = (answers[q.id] || []).includes(opt);
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          const current = answers[q.id] || [];
                          const next = selected ? current.filter((x: string) => x !== opt) : [...current, opt];
                          setAnswers((prev) => ({ ...prev, [q.id]: next }));
                        }}
                        className={`border rounded-md px-3 py-2 text-sm transition-colors ${
                          selected ? 'border-sky-500 bg-sky-50 text-sky-800' : 'hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              ) : q.type === 'scale' ? (
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: n }))}
                      className={`h-10 w-10 rounded-lg border text-sm font-medium transition-colors ${
                        answers[q.id] === n ? 'border-sky-500 bg-sky-50 text-sky-800' : 'hover:bg-slate-50'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              ) : q.type === 'number' ? (
                <input
                  type="number"
                  value={answers[q.id] || ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: Number(e.target.value) }))}
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              ) : (
                <textarea
                  value={answers[q.id] || ''}
                  onChange={(e) => setAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))}
                  rows={3}
                  className="w-full border rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="flex gap-3">
        <Button variant="outline" onClick={handleSaveDraft} disabled={saving}>
          <Save className="h-4 w-4 mr-2" />
          {saving ? 'Kaydediliyor...' : 'Taslak Kaydet'}
        </Button>
        <Button onClick={handleSubmit} disabled={submitting}>
          <Send className="h-4 w-4 mr-2" />
          {submitting ? 'Gönderiliyor...' : 'Gönder'}
        </Button>
      </div>
    </div>
  );
}
