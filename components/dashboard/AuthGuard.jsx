'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getSession } from '@/lib/session';

export default function AuthGuard({ children, requiredRole = 'Admin' }) {
  const router = useRouter();
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (!session) {
      router.replace('/auth/login?portal=admin');
      return;
    }
    if (session.role !== requiredRole) {
      router.replace(`/auth/login?portal=${requiredRole.toLowerCase()}`);
      return;
    }
    setReady(true);
  }, [router, requiredRole]);

  if (!ready) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="h-8 w-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  return children;
}
