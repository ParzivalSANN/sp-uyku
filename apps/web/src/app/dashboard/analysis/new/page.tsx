'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { ArrowLeft, Baby, ClipboardList } from 'lucide-react';

interface Child {
  id: string;
  name: string | null;
  birthDate: string;
}

export default function NewAnalysisPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [selectedChild, setSelectedChild] = useState('');
  const [serviceType, setServiceType] = useState('mini_survey');
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    apiClient
      .get<Child[]>('/service-record/children')
      .then((c) => {
        setChildren(c);
        const preselected = searchParams.get('childId');
        if (preselected && c.find((x) => x.id === preselected)) {
          setSelectedChild(preselected);
        }
      })
      .catch(() => toast.error('Çocuklar yüklenemedi.'))
      .finally(() => setLoading(false));
  }, [searchParams]);

  const handleCreate = async () => {
    if (!selectedChild) {
      toast.error('Lütfen bir çocuk seçin.');
      return;
    }
    setCreating(true);
    try {
      const res: any = await apiClient.post('/service-record/services', {
        childId: selectedChild,
        serviceType,
      });
      toast.success('Analiz başlatıldı.');
      router.push(`/dashboard/analysis/${res.id}/form`);
    } catch (e: any) {
      toast.error(e.message || 'Hata oluştu.');
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/dashboard" className="flex items-center gap-1 text-slate-600">
          <ArrowLeft className="h-4 w-4" /> Geri
        </Link>
      </Button>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Yeni Analiz Başlat</h1>
        <p className="text-slate-500">Çocuğunuzu seçin ve analiz tipini belirleyin.</p>
      </div>

      <Card>
        <CardContent className="space-y-6 pt-6">
          <div className="space-y-2">
            <label className="text-sm font-medium">Çocuk Seçimi</label>
            {loading ? (
              <div className="h-10 bg-slate-100 rounded animate-pulse" />
            ) : children.length === 0 ? (
              <div className="text-sm text-slate-500">
                Henüz çocuk profili yok.{' '}
                <Link href="/dashboard/children/new" className="text-sky-700 hover:underline">
                  Profil ekle
                </Link>
              </div>
            ) : (
              <Select value={selectedChild} onValueChange={(v) => setSelectedChild(v ?? '')}>
                <SelectTrigger>
                  <SelectValue placeholder="Bir çocuk seçin" />
                </SelectTrigger>
                <SelectContent>
                  {children.map((c) => (
                    <SelectItem key={c.id} value={c.id}>
                      <div className="flex items-center gap-2">
                        <Baby className="h-3.5 w-3.5 text-slate-400" />
                        {c.name || 'İsimsiz'} ({new Date(c.birthDate).toLocaleDateString('tr-TR')})
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Analiz Tipi</label>
            <div className="grid gap-3 md:grid-cols-2">
              <button
                type="button"
                onClick={() => setServiceType('mini_survey')}
                className={`border rounded-lg p-4 text-left transition-colors ${
                  serviceType === 'mini_survey' ? 'border-sky-500 bg-sky-50' : 'hover:bg-slate-50'
                }`}
              >
                <div className="font-medium text-sm mb-1 flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-sky-600" /> Mini Anket
                </div>
                <div className="text-xs text-slate-500">Hızlı uyku değerlendirmesi (5-10 dk)</div>
              </button>
              <button
                type="button"
                onClick={() => setServiceType('comprehensive_analysis')}
                className={`border rounded-lg p-4 text-left transition-colors ${
                  serviceType === 'comprehensive_analysis' ? 'border-violet-500 bg-violet-50' : 'hover:bg-slate-50'
                }`}
              >
                <div className="font-medium text-sm mb-1 flex items-center gap-2">
                  <ClipboardList className="h-4 w-4 text-violet-600" /> Kapsamlı Analiz
                </div>
                <div className="text-xs text-slate-500">Detaylı uyku incelemesi (15-20 dk)</div>
              </button>
            </div>
          </div>

          <Button className="w-full" onClick={handleCreate} disabled={creating || children.length === 0}>
            {creating ? 'Oluşturuluyor...' : 'Analizi Başlat'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
