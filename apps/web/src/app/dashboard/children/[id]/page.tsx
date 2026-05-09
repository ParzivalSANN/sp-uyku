'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';
import { ArrowLeft, Save, Trash2, ClipboardList } from 'lucide-react';

interface ChildDetail {
  id: string;
  name: string | null;
  birthDate: string;
  notes: string | null;
  serviceRecords: {
    id: string;
    serviceType: string;
    journeyState: string;
    createdAt: string;
  }[];
}

export default function ChildDetailPage({ params }: { params: { id: string } }) {
  const [child, setChild] = useState<ChildDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  useEffect(() => {
    apiClient
      .get<ChildDetail>(`/service-record/children/${params.id}`)
      .then((c) => {
        setChild(c);
        setName(c.name || '');
        setBirthDate(c.birthDate.slice(0, 10));
        setNotes(c.notes || '');
      })
      .catch(() => toast.error('Profil bulunamadı.'))
      .finally(() => setLoading(false));
  }, [params.id]);

  const handleSave = async () => {
    if (!name || !birthDate) {
      toast.error('İsim ve doğum tarihi zorunludur.');
      return;
    }
    setSaving(true);
    try {
      await apiClient.patch(`/service-record/children/${params.id}`, { name, birthDate, notes });
      toast.success('Profil güncellendi.');
    } catch (e: any) {
      toast.error(e.message || 'Hata oluştu.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm('Bu profili silmek istediğinize emin misiniz?')) return;
    try {
      await apiClient.del(`/service-record/children/${params.id}`);
      toast.success('Profil silindi.');
      router.push('/dashboard/children');
    } catch (e: any) {
      toast.error(e.message || 'Hata oluştu.');
    }
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="h-8 w-48 bg-slate-100 rounded animate-pulse" />
        <Card className="h-64 bg-slate-100 animate-pulse" />
      </div>
    );
  }

  if (!child) {
    return (
      <div className="text-center py-12 text-slate-500">
        Profil bulunamadı.
        <div className="mt-4">
          <Button asChild>
            <Link href="/dashboard/children">Çocuklarıma Dön</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/dashboard/children" className="flex items-center gap-1 text-slate-600">
          <ArrowLeft className="h-4 w-4" /> Geri
        </Link>
      </Button>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">{child.name || 'İsimsiz'}</h1>
        <p className="text-slate-500">Doğum tarihi: {new Date(child.birthDate).toLocaleDateString('tr-TR')}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Profil Bilgileri</CardTitle>
          <CardDescription>Çocuğunuzun bilgilerini güncelleyin.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">İsim</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="birthDate">Doğum Tarihi</Label>
            <Input id="birthDate" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Notlar</Label>
            <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} />
          </div>
          <div className="flex gap-2">
            <Button onClick={handleSave} disabled={saving}>
              <Save className="h-4 w-4 mr-2" />
              {saving ? 'Kaydediliyor...' : 'Kaydet'}
            </Button>
            <Button variant="destructive" onClick={handleDelete}>
              <Trash2 className="h-4 w-4 mr-2" /> Sil
            </Button>
          </div>
        </CardContent>
      </Card>

      <Separator />

      <div>
        <h2 className="text-lg font-semibold text-slate-900 mb-3">Analiz Geçmişi</h2>
        {child.serviceRecords.length === 0 ? (
          <div className="text-sm text-slate-500 mb-3">Henüz analiz kaydı yok.</div>
        ) : (
          <div className="space-y-2">
            {child.serviceRecords.map((s) => (
              <div key={s.id} className="flex items-center justify-between border rounded-lg p-3">
                <div>
                  <div className="text-sm font-medium">{s.serviceType === 'mini_survey' ? 'Mini Anket' : 'Kapsamlı Analiz'}</div>
                  <div className="text-xs text-slate-500">{new Date(s.createdAt).toLocaleDateString('tr-TR')}</div>
                </div>
                <Badge variant={s.journeyState === 'completed' ? 'default' : 'secondary'}>{s.journeyState}</Badge>
              </div>
            ))}
          </div>
        )}
        <Button className="mt-4" variant="outline" asChild>
          <Link href={`/dashboard/analysis/new?childId=${child.id}`}>
            <ClipboardList className="h-4 w-4 mr-2" /> Yeni Analiz Başlat
          </Link>
        </Button>
      </div>
    </div>
  );
}
