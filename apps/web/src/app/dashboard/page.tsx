'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Baby, Plus, FileText, ClipboardList, ArrowRight } from 'lucide-react';

interface Child {
  id: string;
  name: string | null;
  birthDate: string;
}

interface Service {
  id: string;
  serviceType: string;
  journeyState: string;
  createdAt: string;
  child?: { name: string | null } | null;
}

export default function DashboardPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      apiClient.get<Child[]>('/service-record/children').catch(() => [] as Child[]),
      apiClient.get<Service[]>('/service-record/services').catch(() => [] as Service[]),
    ])
      .then(([c, s]) => {
        setChildren(c);
        setServices(s);
      })
      .catch(() => toast.error('Veriler yüklenemedi.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Panel</h1>
        <p className="text-slate-500">Çocuğunuzun uyku analizine hızlı erişim.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        <Card className="bg-gradient-to-br from-sky-50 to-white border-sky-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium flex items-center gap-2 text-sky-800">
              <Baby className="h-4 w-4" /> Çocuklarım
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">{loading ? <Skeleton className="h-8 w-12" /> : children.length}</div>
            <Link href="/dashboard/children" className="text-sm text-sky-700 hover:underline mt-1 inline-flex items-center gap-1">
              Yönet <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-violet-50 to-white border-violet-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium flex items-center gap-2 text-violet-800">
              <ClipboardList className="h-4 w-4" /> Analizler
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">{loading ? <Skeleton className="h-8 w-12" /> : services.length}</div>
            <Link href="/dashboard/analysis/new" className="text-sm text-violet-700 hover:underline mt-1 inline-flex items-center gap-1">
              Yeni başlat <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>

        <Card className="bg-gradient-to-br from-emerald-50 to-white border-emerald-100">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium flex items-center gap-2 text-emerald-800">
              <FileText className="h-4 w-4" /> Raporlar
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-slate-900">
              {loading ? <Skeleton className="h-8 w-12" /> : services.filter((s) => s.journeyState === 'completed').length}
            </div>
            <Link href="/dashboard/reports" className="text-sm text-emerald-700 hover:underline mt-1 inline-flex items-center gap-1">
              Görüntüle <ArrowRight className="h-3 w-3" />
            </Link>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Son Analizler</CardTitle>
              <CardDescription>Son oluşturulan servis kayıtları</CardDescription>
            </div>
            <Button size="sm" variant="outline" asChild>
              <Link href="/dashboard/analysis/new"><Plus className="h-4 w-4 mr-1" /> Yeni</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {loading ? (
              <Skeleton className="h-16 w-full" />
            ) : services.length === 0 ? (
              <div className="text-sm text-slate-500">Henüz analiz başlatmadınız. Hemen bir tane oluşturun.</div>
            ) : (
              services.slice(0, 5).map((s) => (
                <div key={s.id} className="flex items-center justify-between border rounded-lg p-3">
                  <div>
                    <div className="font-medium text-sm">{s.child?.name || 'İsimsiz'}</div>
                    <div className="text-xs text-slate-500">{new Date(s.createdAt).toLocaleDateString('tr-TR')}</div>
                  </div>
                  <Badge variant={s.journeyState === 'completed' ? 'default' : 'secondary'}>{s.journeyState}</Badge>
                </div>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Çocuklarım</CardTitle>
              <CardDescription>Kayıtlı çocuk profilleri</CardDescription>
            </div>
            <Button size="sm" variant="outline" asChild>
              <Link href="/dashboard/children/new"><Plus className="h-4 w-4 mr-1" /> Ekle</Link>
            </Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {loading ? (
              <Skeleton className="h-16 w-full" />
            ) : children.length === 0 ? (
              <div className="text-sm text-slate-500">Henüz çocuk eklenmemiş. Bir profil oluşturarak başlayın.</div>
            ) : (
              children.map((c) => (
                <div key={c.id} className="flex items-center justify-between border rounded-lg p-3">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 text-sm font-bold">
                      {c.name?.charAt(0) || '?'}
                    </div>
                    <div>
                      <div className="font-medium text-sm">{c.name || 'İsimsiz'}</div>
                      <div className="text-xs text-slate-500">{new Date(c.birthDate).toLocaleDateString('tr-TR')}</div>
                    </div>
                  </div>
                  <Button size="sm" variant="ghost" asChild>
                    <Link href={`/dashboard/children/${c.id}`}>Detay</Link>
                  </Button>
                </div>
              ))
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
