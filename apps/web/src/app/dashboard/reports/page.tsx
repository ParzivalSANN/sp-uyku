'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { ArrowLeft, FileText, Eye } from 'lucide-react';

interface Report {
  id: string;
  caseId: string;
  createdAt: string;
  updatedAt: string;
}

interface Service {
  id: string;
  serviceType: string;
  journeyState: string;
  createdAt: string;
  child?: { name: string | null } | null;
  caseRecord?: { id: string; report?: Report | null } | null;
}

export default function ReportsPage() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<Service[]>('/service-record/services')
      .then(setServices)
      .catch(() => toast.error('Raporlar yüklenemedi.'))
      .finally(() => setLoading(false));
  }, []);

  const withReport = services.filter((s) => s.caseRecord?.report);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Raporlar</h1>
          <p className="text-slate-500">Tamamlanan analiz raporlarınız.</p>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard"><ArrowLeft className="h-4 w-4 mr-1" /> Panele Dön</Link>
        </Button>
      </div>

      {loading ? (
        <div className="space-y-3">
          {[1, 2].map((i) => (
            <Skeleton key={i} className="h-24 w-full" />
          ))}
        </div>
      ) : withReport.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <FileText className="h-10 w-10 text-slate-300 mx-auto mb-3" />
            <div className="text-slate-500 mb-2">Henüz tamamlanmış rapor yok.</div>
            <div className="text-sm text-slate-400">Bir analiz tamamlandığında rapor burada görünecek.</div>
            <Button className="mt-4" asChild>
              <Link href="/dashboard/analysis/new">Yeni Analiz Başlat</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {withReport.map((s) => (
            <Card key={s.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">
                      {s.child?.name || 'İsimsiz'} — {s.serviceType === 'mini_survey' ? 'Mini Anket' : 'Kapsamlı Analiz'}
                    </div>
                    <div className="text-xs text-slate-500">
                      {new Date(s.caseRecord!.report!.createdAt).toLocaleDateString('tr-TR')}
                    </div>
                  </div>
                </div>
                <Button size="sm" variant="outline" asChild>
                  <Link href={`/dashboard/reports/${s.caseRecord!.report!.id}`}>
                    <Eye className="h-4 w-4 mr-1" /> Görüntüle
                  </Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
