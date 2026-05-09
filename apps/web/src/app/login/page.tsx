'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { apiClient } from '@/lib/api-client';
import { useAuth } from '@/context/auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { toast } from 'sonner';
import { Moon, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = async (mode: 'login' | 'register') => {
    if (!email || !password) {
      toast.error('E-posta ve şifre gereklidir.');
      return;
    }
    setIsLoading(true);
    try {
      const path = mode === 'login' ? '/identity/login' : '/identity/register';
      const res: any = await apiClient.post(path, { email, password, consentKvkk: true });
      await login(res.accessToken, res.user);
      toast.success(mode === 'login' ? 'Giriş başarılı.' : 'Kayıt oluşturuldu.');
      window.location.href = '/dashboard';
    } catch (e: any) {
      toast.error(e.message || 'Bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-sm space-y-6">
        <div className="flex items-center justify-center gap-2 text-2xl font-bold text-slate-900">
          <Moon className="h-7 w-7 text-sky-600" />
          sp-uyku
        </div>
        <Card>
          <CardHeader>
            <CardTitle className="text-center">Hoş Geldiniz</CardTitle>
            <CardDescription className="text-center">
              Çocuğunuzun uyku kalitesini artırın
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs defaultValue="login" className="w-full">
              <TabsList className="grid w-full grid-cols-2 mb-4">
                <TabsTrigger value="login">Giriş</TabsTrigger>
                <TabsTrigger value="register">Kayıt</TabsTrigger>
              </TabsList>
              <TabsContent value="login" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">E-posta</Label>
                  <Input id="email" type="email" placeholder="ornek@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Şifre</Label>
                  <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <Button className="w-full" onClick={() => handleSubmit('login')} disabled={isLoading}>
                  {isLoading ? 'Giriş yapılıyor...' : 'Giriş Yap'}
                </Button>
              </TabsContent>
              <TabsContent value="register" className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email-reg">E-posta</Label>
                  <Input id="email-reg" type="email" placeholder="ornek@email.com" value={email} onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password-reg">Şifre</Label>
                  <Input id="password-reg" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
                </div>
                <Button className="w-full" variant="secondary" onClick={() => handleSubmit('register')} disabled={isLoading}>
                  {isLoading ? 'Kaydediliyor...' : 'Kayıt Ol'}
                </Button>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
        <Link href="/" className="flex items-center justify-center gap-1 text-sm text-slate-500 hover:text-slate-800">
          <ArrowLeft className="h-3 w-3" /> Ana sayfaya dön
        </Link>
      </div>
    </div>
  );
}
