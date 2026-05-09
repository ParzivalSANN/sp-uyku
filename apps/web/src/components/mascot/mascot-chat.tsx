'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api-client';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';
import { X, Send, Sparkles, Baby, FileText, ClipboardList, UserRound, Lightbulb } from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'system';
  text: string;
  actions?: QuickAction[];
}

interface QuickAction {
  label: string;
  value: string;
  icon?: React.ReactNode;
}

const quickActions: QuickAction[] = [
  { label: 'Yeni analiz', value: 'Yeni uyku analizi başlatmak istiyorum', icon: <ClipboardList className="h-3.5 w-3.5" /> },
  { label: 'Çocuklarım', value: 'Çocuk profillerimi görüntülemek istiyorum', icon: <Baby className="h-3.5 w-3.5" /> },
  { label: 'Raporlar', value: 'Uyku raporlarıma bakmak istiyorum', icon: <FileText className="h-3.5 w-3.5" /> },
  { label: 'Uyku ipuçları', value: 'Çocuk uyku ipuçları almak istiyorum', icon: <Lightbulb className="h-3.5 w-3.5" /> },
  { label: 'Uzman desteği', value: 'Uzman desteği istiyorum', icon: <UserRound className="h-3.5 w-3.5" /> },
];

const WELCOME: ChatMessage = {
  id: 'welcome',
  role: 'assistant',
  text: 'Merhaba! Ben sp-uyku asistanınız. Nasıl yardımcı olabilirim? 😊',
  actions: quickActions,
};

export function MascotChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME]);
  const [draft, setDraft] = useState('');
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const send = async (text: string) => {
    if (!text.trim() || busy) return;
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: text.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setDraft('');
    setBusy(true);

    try {
      const res: any = await apiClient.post('/mascot/chat', { message: userMsg.text, history: messages.slice(-8).map((m) => ({ role: m.role, text: m.text })) });
      const assistantMsg: ChatMessage = {
        id: `a-${Date.now()}`,
        role: 'assistant',
        text: res.answer || 'Size nasıl yardımcı olabilirim?',
        actions: res.actions?.length ? res.actions.map((a: any) => ({ label: a.label, value: a.value })) : undefined,
      };
      setMessages((prev) => [...prev, assistantMsg]);

      if (res.escalate) {
        toast.info('Uzman desteği talebiniz alındı. Kısa sürede size dönüş yapılacak.');
      }
    } catch (e: any) {
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: 'assistant', text: 'Şu anda bağlantıda bir sorun var. Lütfen tekrar deneyin.' },
      ]);
    } finally {
      setBusy(false);
    }
  };

  const handleAction = (action: QuickAction) => {
    if (action.value.includes('analiz')) router.push('/dashboard/analysis/new');
    if (action.value.includes('profil') || action.value.includes('Çocuk')) router.push('/dashboard/children');
    if (action.value.includes('rapor')) router.push('/dashboard/reports');
    send(action.value);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={`fixed bottom-20 right-4 lg:bottom-8 z-50 flex items-center justify-center w-14 h-14 rounded-full shadow-lg transition-transform hover:scale-105 active:scale-95 ${open ? 'bg-slate-800 text-white' : 'bg-sky-600 text-white'}`}
        aria-label={open ? 'Asistanı kapat' : 'Asistanı aç'}
      >
        {open ? <X className="h-6 w-6" /> : <Sparkles className="h-6 w-6" />}
      </button>

      {/* Chat Panel */}
      {open && (
        <Card className="fixed bottom-36 right-4 lg:bottom-24 z-50 w-[90vw] max-w-sm h-[28rem] flex flex-col shadow-xl border-sky-100">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b bg-sky-50 rounded-t-lg">
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-sky-600 text-white flex items-center justify-center">
                <Sparkles className="h-4 w-4" />
              </div>
              <div>
                <div className="text-sm font-semibold text-slate-900">sp-uyku Asistanı</div>
                <div className="text-[10px] text-slate-500">{busy ? 'Yazıyor...' : 'Çevrimiçi'}</div>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-slate-500 hover:text-slate-800 p-1">
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Messages */}
          <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div
                  className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === 'user'
                      ? 'bg-sky-600 text-white rounded-br-md'
                      : 'bg-slate-100 text-slate-800 rounded-bl-md'
                  }`}
                >
                  <div className="text-xs font-semibold opacity-70 mb-0.5">
                    {msg.role === 'user' ? 'Siz' : 'Asistan'}
                  </div>
                  <div className="whitespace-pre-line">{msg.text}</div>

                  {msg.actions && msg.actions.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-3">
                      {msg.actions.map((action) => (
                        <button
                          key={action.label}
                          onClick={() => handleAction(action)}
                          className="inline-flex items-center gap-1.5 bg-white border border-slate-200 hover:border-sky-400 hover:text-sky-700 text-slate-700 text-xs font-medium rounded-full px-3 py-1.5 transition-colors"
                        >
                          {action.icon}
                          {action.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {busy && (
              <div className="flex justify-start">
                <div className="bg-slate-100 rounded-2xl rounded-bl-md px-3.5 py-2.5 text-sm text-slate-500">
                  <span className="inline-flex gap-1">
                    <span className="animate-bounce">.</span>
                    <span className="animate-bounce delay-100">.</span>
                    <span className="animate-bounce delay-200">.</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-3 border-t">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(draft);
              }}
              className="flex items-center gap-2"
            >
              <Input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder="Bir şeyler yazın..."
                className="flex-1 h-10"
                disabled={busy}
              />
              <Button type="submit" size="icon" className="h-10 w-10 rounded-full" disabled={busy || !draft.trim()}>
                <Send className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </Card>
      )}
    </>
  );
}
