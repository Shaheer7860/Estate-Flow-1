'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function TenantDashboardRedirect() {
  const router = useRouter();
  useEffect(() => { router.replace('/tenant'); }, [router]);
  return null;
}
