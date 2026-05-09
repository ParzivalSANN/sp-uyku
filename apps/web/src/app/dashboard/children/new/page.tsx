'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';

export default function NewChildPage() {
  const [name, setName] = useState('');
  const [birthDate, setBirthDate] = useState('');
  const [notes, setNotes] = useState('');
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  const handleSave = async () => {
    if (!name || !birthDate) {
      toast.error('İsim ve doğum tarihi zorunludur.');
      return;
    }
    setSaving(true);
    try {
      await apiClient.post('/service-record/children', { name, birthDate, notes });
      toast.success('Profil oluşturuldu.');
      router.push('/dashboard/children');
    } catch (e: any) {
      toast.error(e.message || 'Hata oluştu.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-xl">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/dashboard/children" className="flex items-center gap-1 text-slate-600">
          <ArrowLeft className="h-4 w-4" /> Geri
        </Link>
      </Button>
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Yeni Çocuk Profili</h1>
        <p className="text-slate-500">Çocuğunuzun bilgilerini girin.</p>
      </div>
      <Card>
        <CardContent className="space-y-4 pt-6">
          <div className="space-y-2">
            <Label htmlFor="name">İsim</Label>
            <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Örn: Ege" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="birthDate">Doğum Tarihi</Label>
            <Input id="birthDate" type="date" value={birthDate} onChange={(e) => setBirthDate(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="notes">Notlar</Label>
            <Textarea id="notes" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Eklemek istediğiniz notlar..." />
          </div>
          <Button className="w-full" onClick={handleSave} disabled={saving}>
            <Save className="h-4 w-4 mr-2" />
            {saving ? 'Kaydediliyor...' : 'Kaydet'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
