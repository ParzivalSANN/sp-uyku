'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { ArrowLeft, FileText, Printer, Share2 } from 'lucide-react';

interface ReportDetail {
  id: string;
  caseId: string;
  versions: {
    v: number;
    title?: string;
    sections?: { heading: string; content: string }[];
    generatedAt?: string;
  }[];
  createdAt: string;
}

export default function ReportDetailPage({ params }: { params: { id: string } }) {
  const [report, setReport] = useState<ReportDetail | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<ReportDetail>(`/report/reports/${params.id}`)
      .then(setReport)
      .catch(() => toast.error('Rapor yüklenemedi.'))
      .finally(() => setLoading(false));
  }, [params.id]);

  if (loading) {
    return (
      <div className="space-y-4 max-w-3xl">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!report) {
    return (
      <div className="text-center py-12 text-slate-500">
        Rapor bulunamadı.
        <div className="mt-4">
          <Button asChild>
            <Link href="/dashboard/reports">Raporlara Dön</Link>
          </Button>
        </div>
      </div>
    );
  }

  const latest = report.versions[report.versions.length - 1];

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard/reports" className="flex items-center gap-1 text-slate-600">
            <ArrowLeft className="h-4 w-4" /> Geri
          </Link>
        </Button>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" onClick={() => toast.info('Paylaşım yakında geliyor.')}>
            <Share2 className="h-4 w-4 mr-1" /> Paylaş
          </Button>
          <Button variant="outline" size="sm" onClick={() => window.print()}>
            <Printer className="h-4 w-4 mr-1" /> Yazdır
          </Button>
        </div>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-slate-900">{latest?.title || 'Uyku Analiz Raporu'}</h1>
        <p className="text-slate-500 text-sm">
          {latest?.generatedAt ? new Date(latest.generatedAt).toLocaleDateString('tr-TR') : new Date(report.createdAt).toLocaleDateString('tr-TR')}
        </p>
      </div>

      <Card>
        <CardContent className="p-6 space-y-6">
          {latest?.sections && latest.sections.length > 0 ? (
            latest.sections.map((section, idx) => (
              <div key={idx}>
                <h3 className="font-semibold text-slate-900 mb-2">{section.heading}</h3>
                <p className="text-slate-700 leading-relaxed whitespace-pre-line">{section.content}</p>
                {idx < latest.sections!.length - 1 && <Separator className="mt-4" />}
              </div>
            ))
          ) : (
            <div className="text-slate-500 text-sm">
              Rapor içeriği henüz oluşturulmamış veya yapılandırılmamış.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
