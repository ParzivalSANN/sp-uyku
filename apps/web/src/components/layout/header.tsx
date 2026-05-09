'use client';

import { useAuth } from '@/context/auth-context';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { LogOut } from 'lucide-react';

export function Header() {
  const { user, logout } = useAuth();

  return (
    <header className="lg:hidden sticky top-0 z-40 flex items-center justify-between border-b bg-white px-4 h-14">
      <div className="flex items-center gap-2 text-lg font-bold text-slate-900">
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-sky-100 text-sky-700">💤</span>
        sp-uyku
      </div>
      <div className="flex items-center gap-2">
        <Avatar className="h-8 w-8">
          <AvatarFallback className="bg-sky-100 text-sky-700 text-xs">
            {user?.email?.slice(0, 2).toUpperCase() || 'U'}
          </AvatarFallback>
        </Avatar>
        <Button variant="ghost" size="icon" onClick={logout}>
          <LogOut className="h-4 w-4 text-slate-600" />
        </Button>
      </div>
    </header>
  );
}
