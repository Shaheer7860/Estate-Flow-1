'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { clearSession } from '@/lib/session';
import {
  LayoutDashboard, FileText, DollarSign, CreditCard, Receipt,
  LogOut, Building2, ChevronLeft, ChevronRight, Home
} from 'lucide-react';
import { useState } from 'react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) { return twMerge(clsx(inputs)); }

const navigation = [
  { name: 'Dashboard', href: '/tenant', icon: LayoutDashboard },
  { name: 'My Lease', href: '/tenant/lease', icon: FileText },
  { name: 'Payments & Billing', href: '/tenant/payments', icon: DollarSign },
  { name: 'Payment Methods', href: '/tenant/payment-methods', icon: CreditCard },
  { name: 'Transactions', href: '/tenant/transactions', icon: Receipt },
];

export default function TenantSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  function handleLogout() {
    clearSession();
    router.push('/auth/login?portal=tenant');
  }

  return (
    <div className={cn(
      'flex flex-col bg-slate-900 border-r border-slate-800 text-white transition-all duration-300 h-screen sticky top-0',
      collapsed ? 'w-20' : 'w-64'
    )}>
      <div className="h-16 flex items-center justify-between px-4 border-b border-slate-800 shrink-0">
        {!collapsed && (
          <Link href="/tenant" className="flex items-center gap-2 overflow-hidden">
            <div className="logo-gradient logo-glow p-1.5 rounded-lg shrink-0">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <div className="overflow-hidden">
              <span className="font-bold text-base text-white whitespace-nowrap block">Tenant Portal</span>
              <span className="text-xs gradient-text whitespace-nowrap block font-semibold">EstateFlow</span>
            </div>
          </Link>
        )}
        {collapsed && (
          <Link href="/tenant" className="mx-auto">
            <div className="logo-gradient logo-glow p-1.5 rounded-lg">
              <Building2 className="h-5 w-5 text-white" />
            </div>
          </Link>
        )}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn('p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors', collapsed ? 'hidden' : 'block')}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>

      {collapsed && (
        <button onClick={() => setCollapsed(false)} className="mx-auto mt-4 p-1.5 rounded-lg hover:bg-slate-800 text-slate-400 hover:text-white transition-colors">
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
        {navigation.map((item) => {
          const isActive = item.href === '/tenant' ? pathname === '/tenant' : pathname.startsWith(item.href);
          const isSubmit = item.name === 'Submit Request';
          return (
            <Link
              key={item.name}
              href={item.href}
              title={collapsed ? item.name : undefined}
              className={cn(
                'flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group relative',
                isSubmit
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
                  : isActive
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              )}
            >
              <item.icon className={cn('h-5 w-5 shrink-0', isActive || isSubmit ? 'text-white' : 'text-slate-400 group-hover:text-white')} />
              {!collapsed && <span className="font-medium text-sm whitespace-nowrap">{item.name}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-3 border-t border-slate-800 space-y-1 shrink-0">
        <Link href="/" title={collapsed ? 'Back to Site' : undefined}
          className={cn('flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-300 hover:bg-slate-800 hover:text-white transition-colors group', collapsed && 'justify-center')}>
          <Home className="h-5 w-5 text-slate-400 group-hover:text-white shrink-0" />
          {!collapsed && <span className="font-medium text-sm">Back to Site</span>}
        </Link>
        <button onClick={handleLogout} className={cn('w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors group', collapsed && 'justify-center')}
          title={collapsed ? 'Logout' : undefined}>
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="font-medium text-sm">Logout</span>}
        </button>
      </div>
    </div>
  );
}
