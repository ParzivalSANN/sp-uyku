'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { useAuth } from '@/context/auth-context';
import { LayoutDashboard, Baby, FileText, ClipboardList, Shield } from 'lucide-react';

const nav = [
  { href: '/dashboard', label: 'Panel', icon: LayoutDashboard },
  { href: '/dashboard/children', label: 'Çocuklarım', icon: Baby },
  { href: '/dashboard/analysis/new', label: 'Analiz', icon: ClipboardList },
  { href: '/dashboard/reports', label: 'Raporlar', icon: FileText },
];

export function MobileNav() {
  const pathname = usePathname();
  const { user } = useAuth();

  const allNav = user?.roles.includes('admin')
    ? [...nav, { href: '/admin', label: 'Admin', icon: Shield }]
    : nav;

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-50 border-t bg-white flex justify-around items-center h-16">
      {allNav.map((item) => {
        const active = pathname === item.href || pathname.startsWith(`${item.href}/`);
        const Icon = item.icon;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={cn(
              'flex flex-col items-center justify-center gap-0.5 text-[10px] font-medium transition-colors w-full h-full',
              active ? 'text-sky-700' : 'text-slate-500'
            )}
          >
            <Icon className="h-5 w-5" />
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
