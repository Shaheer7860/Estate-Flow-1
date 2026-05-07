'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Building2, 
  Users, 
  FileText, 
  MessageSquare, 
  CreditCard,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  Handshake,
  FileBadge,
  Map
} from 'lucide-react';
import { useState } from 'react';
import { clearSession } from '@/lib/session';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs) {
  return twMerge(clsx(inputs));
}

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Properties', href: '/dashboard/properties', icon: Building2 },
  { name: 'Property Map', href: '/dashboard/map', icon: Map },
  { name: 'Tenants & Leases', href: '/dashboard/leases',    icon: FileText },
  { name: 'Contracts',       href: '/dashboard/contracts', icon: FileBadge },
  { name: 'Enquiries', href: '/dashboard/enquiries', icon: MessageSquare },
  { name: 'Offers',    href: '/dashboard/offers',    icon: Handshake },
  { name: 'Financials', href: '/dashboard/financials', icon: CreditCard },
  { name: 'Users & Roles', href: '/dashboard/users', icon: Users },
  { name: 'Audit Logs', href: '/dashboard/audit-logs', icon: ShieldCheck },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);

  function handleLogout() {
    clearSession();
    router.push('/auth/login?portal=admin');
  }

  return (
    <div className={cn(
      "flex flex-col bg-gray-900 border-r border-gray-800 text-white transition-all duration-300 h-screen sticky top-0",
      collapsed ? "w-20" : "w-64"
    )}>
      {/* Logo Area */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-gray-800 shrink-0">
        {!collapsed && (
          <Link href="/dashboard" className="flex items-center gap-2 overflow-hidden">
            <div className="logo-gradient logo-glow p-1.5 rounded-lg shrink-0">
              <Building2 className="h-5 w-5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight gradient-text whitespace-nowrap">EstateFlow</span>
          </Link>
        )}
        {collapsed && (
          <Link href="/dashboard" className="mx-auto">
            <div className="logo-gradient logo-glow p-1.5 rounded-lg">
              <Building2 className="h-5 w-5 text-white" />
            </div>
          </Link>
        )}
        <button 
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            "p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors",
            collapsed ? "hidden" : "block"
          )}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>
      </div>

      {collapsed && (
        <button 
          onClick={() => setCollapsed(false)}
          className="mx-auto mt-4 p-1.5 rounded-lg hover:bg-gray-800 text-gray-400 hover:text-white transition-colors"
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      )}

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1 scrollbar-hide">
        {navigation.map((item) => {
          const isActive = pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors group relative",
                isActive 
                  ? "bg-blue-600 text-white" 
                  : "text-gray-300 hover:bg-gray-800 hover:text-white"
              )}
              title={collapsed ? item.name : undefined}
            >
              <item.icon className={cn(
                "h-5 w-5 shrink-0",
                isActive ? "text-white" : "text-gray-400 group-hover:text-white"
              )} />
              {!collapsed && (
                <span className="font-medium text-sm whitespace-nowrap">{item.name}</span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom Actions */}
      <div className="p-3 border-t border-gray-800 space-y-1 shrink-0">
        <Link
          href="/dashboard/settings"
          className={cn(
            "flex items-center gap-3 px-3 py-2.5 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors group",
            collapsed && "justify-center"
          )}
          title={collapsed ? "Settings" : undefined}
        >
          <Settings className="h-5 w-5 text-gray-400 group-hover:text-white shrink-0" />
          {!collapsed && <span className="font-medium text-sm">Settings</span>}
        </Link>
        <button
          onClick={handleLogout}
          className={cn(
            "w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors group",
            collapsed && "justify-center"
          )}
          title={collapsed ? "Logout" : undefined}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {!collapsed && <span className="font-medium text-sm">Logout</span>}
        </button>
      </div>
    </div>
  );
}
