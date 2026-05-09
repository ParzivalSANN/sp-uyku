'use client';

import { useState } from 'react';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { ArrowLeft, Plus, Save } from 'lucide-react';

export default function AdminPage() {
  const [token, setToken] = useState('');
  const [questionText, setQuestionText] = useState('');
  const [type, setType] = useState('single_choice');
  const [options, setOptions] = useState('');
  const [category, setCategory] = useState('');
  const [ageRelevance, setAgeRelevance] = useState('');

  const addQuestion = async () => {
    try {
      await apiClient.post(
        '/form-engine/questions',
        {
          questionText,
          type,
          options: options.split(',').map((o) => o.trim()).filter(Boolean),
          category: category || undefined,
          ageRelevance: ageRelevance.split(',').map((a) => a.trim()).filter(Boolean),
        },
      );
      toast.success('Soru eklendi.');
      setQuestionText('');
      setOptions('');
    } catch (e: any) {
      toast.error(e.message || 'Hata oluştu.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 lg:p-8">
      <div className="max-w-3xl mx-auto space-y-6">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/dashboard" className="flex items-center gap-1 text-slate-600">
            <ArrowLeft className="h-4 w-4" /> Panele Dön
          </Link>
        </Button>
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Panel</h1>
          <p className="text-slate-500">Soru bankası ve form yönetimi.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>API Kimlik Doğrulama</CardTitle>
            <CardDescription>Admin işlemleri için Bearer token gerekir (token interceptor ile otomatik eklenir).</CardDescription>
          </CardHeader>
          <CardContent>
            <Label>JWT Token (manuel test için)</Label>
            <Input value={token} onChange={(e) => setToken(e.target.value)} placeholder="Bearer token" className="mt-1" />
          </CardContent>
        </Card>

        <Tabs defaultValue="questions" className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="questions">Soru Bankası</TabsTrigger>
            <TabsTrigger value="templates">Form Şablonları</TabsTrigger>
          </TabsList>
          <TabsContent value="questions" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Yeni Soru Ekle</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="qText">Soru Metni</Label>
                  <Input id="qText" value={questionText} onChange={(e) => setQuestionText(e.target.value)} placeholder="Örn: Çocuğunuz gece kaç kez uyanıyor?" />
                </div>
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="qType">Tür</Label>
                    <Select value={type} onValueChange={(v) => setType(v ?? '')}>
                      <SelectTrigger id="qType"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="single_choice">Tekli Seçim</SelectItem>
                        <SelectItem value="multi_choice">Çoklu Seçim</SelectItem>
                        <SelectItem value="scale">Skala (1-10)</SelectItem>
                        <SelectItem value="text">Metin</SelectItem>
                        <SelectItem value="number">Sayı</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="qCategory">Kategori</Label>
                    <Input id="qCategory" value={category} onChange={(e) => setCategory(e.target.value)} placeholder="Örn: gece_uykusu" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="qOptions">Seçenekler (virgülle ayırın)</Label>
                  <Input id="qOptions" value={options} onChange={(e) => setOptions(e.target.value)} placeholder="Hiç, 1-2 kez, 3+ kez" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="qAge">Yaş Aralığı (virgülle ayırın)</Label>
                  <Input id="qAge" value={ageRelevance} onChange={(e) => setAgeRelevance(e.target.value)} placeholder="0-1, 1-3, 3-6" />
                </div>
                <Button onClick={addQuestion} disabled={!questionText}>
                  <Plus className="h-4 w-4 mr-2" /> Soru Ekle
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
          <TabsContent value="templates">
            <Card>
              <CardContent className="py-12 text-center text-slate-500">
                Form şablonu yönetimi yakında eklenecek.
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
