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
import { toast } from 'sonner';
import { ArrowLeft, Save } from 'lucide-react';

interface Child {
  id: string;
  name: string | null;
  birthDate: string;
  notes: string | null;
}

export default function ChildrenPage() {
  const [children, setChildren] = useState<Child[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    apiClient
      .get<Child[]>('/service-record/children')
      .then(setChildren)
      .catch(() => toast.error('Çocuklar yüklenemedi.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Çocuklarım</h1>
          <p className="text-slate-500">Çocuk profillerini yönetin ve yeni profil ekleyin.</p>
        </div>
        <Button asChild>
          <Link href="/dashboard/children/new">Yeni Profil Ekle</Link>
        </Button>
      </div>

      {loading ? (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i} className="h-32 animate-pulse bg-slate-100" />
          ))}
        </div>
      ) : children.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <div className="text-slate-500 mb-4">Henüz çocuk profili eklenmemiş.</div>
            <Button asChild>
              <Link href="/dashboard/children/new">İlk Profili Oluştur</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {children.map((child) => (
            <Card key={child.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-2">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-sky-100 flex items-center justify-center text-sky-700 font-bold text-lg">
                    {child.name?.charAt(0) || '?'}
                  </div>
                  <div>
                    <CardTitle className="text-base">{child.name || 'İsimsiz'}</CardTitle>
                    <CardDescription>{new Date(child.birthDate).toLocaleDateString('tr-TR')}</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                {child.notes && <p className="text-sm text-slate-600 line-clamp-2 mb-3">{child.notes}</p>}
                <Button size="sm" variant="outline" className="w-full" asChild>
                  <Link href={`/dashboard/children/${child.id}`}>Profili Görüntüle</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
