'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';
import { Building2, Home, Plus, LogOut, User, Handshake, MessageCircle, DollarSign, ShoppingBag, Wallet, Bell, X } from 'lucide-react';
import { getSession, clearSession } from '@/lib/session';

export default function OwnerLayout({ children }) {
  const router = useRouter();
  const pathname = usePathname();
  const [owner, setOwner] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (!session) { router.replace('/auth/login?portal=owner'); return; }
    if (session.role !== 'Owner') { router.replace('/auth/login?portal=owner'); return; }
    setOwner(session);
  }, [router]);

  function handleLogout() {
    clearSession();
    router.push('/auth/login?portal=owner');
  }

  if (!owner) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
      <div className="h-8 w-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
    </div>
  );

  const nav = [
    { href: '/owner/dashboard',      label: 'My Properties',    icon: Home },
    { href: '/owner/offers',          label: 'Offers Received',  icon: Handshake },
    { href: '/owner/payments',        label: 'Rent Approvals',   icon: DollarSign },
    { href: '/owner/sale-payments',   label: 'Sale Payments',    icon: ShoppingBag },
    { href: '/owner/payment-methods', label: 'Payment Methods',  icon: Wallet },
    { href: '/owner/messages',        label: 'Messages',         icon: MessageCircle },
    { href: '/owner/properties/new',  label: 'Submit Property',  icon: Plus },
  ];

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      {/* Sidebar */}
      <div className="flex flex-col bg-gray-900 text-white w-64 h-screen sticky top-0 shrink-0">
        <div className="h-16 flex items-center gap-3 px-5 border-b border-gray-800">
          <div className="logo-gradient logo-glow p-1.5 rounded-lg">
            <Building2 className="h-4 w-4 text-white" />
          </div>
          <div>
            <p className="font-bold text-sm gradient-text leading-tight">EstateFlow</p>
            <p className="text-xs text-orange-400 leading-tight">Owner Portal</p>
          </div>
        </div>

        <nav className="flex-1 py-6 px-3 space-y-1 overflow-y-auto">
          {nav.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + '/');
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${active ? 'bg-orange-500 text-white' : 'text-gray-300 hover:bg-gray-800 hover:text-white'}`}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="text-sm font-medium">{label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-3 border-t border-gray-800 space-y-1">
          <div className="flex items-center gap-3 px-3 py-2.5 text-gray-400">
            <User className="h-4 w-4 shrink-0" />
            <span className="text-xs truncate">{owner.first_name} {owner.last_name}</span>
          </div>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors"
          >
            <LogOut className="h-5 w-5 shrink-0" />
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="h-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-6 shrink-0 sticky top-0 z-30">
          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-white">Welcome, {owner.first_name}!</h2>
            <p className="text-xs text-gray-400">Owner Portal — <span className="gradient-text font-semibold">EstateFlow</span></p>
          </div>

          <div className="flex items-center gap-4">
            {/* Bell */}
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-orange-500 ring-2 ring-white dark:ring-gray-900" />
            </button>

            {/* Name + role + avatar */}
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-medium text-gray-900 dark:text-white leading-none">
                  {owner.first_name} {owner.last_name}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {owner.role || 'Owner'}
                </span>
              </div>
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center justify-center h-9 w-9 rounded-full bg-orange-500 text-white font-semibold text-sm hover:ring-2 hover:ring-orange-500 hover:ring-offset-2 transition-all"
              >
                {`${owner.first_name?.[0] ?? ''}${owner.last_name?.[0] ?? ''}`}
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>

      {/* Notifications dropdown */}
      {showNotifications && (
        <div className="fixed top-16 right-4 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
            <button onClick={() => setShowNotifications(false)} className="text-gray-400 hover:text-gray-600">
              <X className="h-4 w-4" />
            </button>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">No new notifications</p>
          </div>
        </div>
      )}

      {/* Profile dropdown */}
      {showProfile && (
        <div className="fixed top-16 right-4 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <p className="font-semibold text-gray-900 dark:text-white">
              {owner.first_name} {owner.last_name}
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-400">{owner.email}</p>
          </div>
          <div className="py-2">
            <button
              onClick={() => { setShowProfile(false); handleLogout(); }}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
