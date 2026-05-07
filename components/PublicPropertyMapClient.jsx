'use client';

import dynamic from 'next/dynamic';
import { RefreshCw } from 'lucide-react';

const PublicPropertyMap = dynamic(
  () => import('@/components/PublicPropertyMap'),
  {
    ssr: false,
    loading: () => (
      <div className="rounded-2xl bg-gray-100 animate-pulse flex items-center justify-center" style={{ height: 580 }}>
        <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
      </div>
    ),
  }
);

export default function PublicPropertyMapClient({ properties }) {
  return <PublicPropertyMap properties={properties} />;
}
