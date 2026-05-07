'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import TenantSidebar from '@/components/tenant/TenantSidebar';
import { Bell, X } from 'lucide-react';
import { getSession, clearSession } from '@/lib/session';

export default function TenantLayout({ children }) {
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (!session) { router.replace('/auth/login?portal=tenant'); return; }
    if (session.role !== 'Tenant') { router.replace('/auth/login?portal=tenant'); return; }
    setUser(session);
    setReady(true);
  }, [router]);

  const handleLogout = () => {
    clearSession();
    router.push('/auth/login?portal=tenant');
  };

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-950">
        <div className="h-8 w-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }
  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950 overflow-hidden">
      <TenantSidebar />
      <div className="flex flex-col flex-1 overflow-hidden">
        <header className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 h-16 flex items-center justify-between px-4 sm:px-6 lg:px-8 sticky top-0 z-30 shrink-0">
          <div />
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 text-gray-400 hover:text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
            >
              <Bell className="h-6 w-6" />
              <span className="absolute top-1.5 right-1.5 block h-2.5 w-2.5 rounded-full bg-emerald-500 ring-2 ring-white dark:ring-gray-900" />
            </button>
            <div className="flex items-center gap-3 pl-4 border-l border-gray-200 dark:border-gray-700">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-medium text-gray-900 dark:text-white leading-none">
                  {user ? `${user.first_name} ${user.last_name}` : 'John Doe'}
                </span>
                <span className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {user?.role || 'Tenant'}
                </span>
              </div>
              <button 
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center justify-center h-9 w-9 rounded-full bg-emerald-600 text-white font-semibold text-sm hover:ring-2 hover:ring-emerald-600 hover:ring-offset-2 transition-all"
              >
                {user ? `${user.first_name?.[0] ?? ''}${user.last_name?.[0] ?? ''}` : 'JD'}
              </button>
            </div>
          </div>
        </header>
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          {children}
        </main>
      </div>

      {/* Notifications Dropdown */}
      {showNotifications && (
        <div className="fixed top-16 right-4 w-80 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex justify-between items-center">
              <h3 className="font-semibold text-gray-900 dark:text-white">Notifications</h3>
              <button 
                onClick={() => setShowNotifications(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>
          <div className="p-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">No new notifications</p>
          </div>
        </div>
      )}

      {/* Profile Dropdown */}
      {showProfile && (
        <div className="fixed top-16 right-4 w-64 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700">
            <p className="font-semibold text-gray-900 dark:text-white">
              {user ? `${user.first_name} ${user.last_name}` : 'John Doe'}
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email || 'john.doe@example.com'}</p>
          </div>
          <div className="py-2">
            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
              Profile Settings
            </button>
            <button className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-700">
              Account Settings
            </button>
            <button 
              onClick={handleLogout}
              className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
