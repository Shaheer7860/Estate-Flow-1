'use client';

import { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import { MapPin, RefreshCw } from 'lucide-react';

/* ── Dynamically import map (Leaflet needs browser APIs — no SSR) ── */
const PropertyMap = dynamic(
  () => import('@/components/dashboard/PropertyMap'),
  { ssr: false, loading: () => (
    <div className="flex-1 flex items-center justify-center min-h-[520px] bg-gray-100 dark:bg-gray-800 rounded-xl">
      <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
    </div>
  )}
);

export default function MapPage() {
  const [properties, setProperties] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState('');

  async function fetchProperties() {
    setLoading(true);
    setError('');
    try {
      const res  = await fetch('/api/properties?all_statuses=1&limit=500');
      const json = await res.json();
      setProperties(json.data ?? []);
    } catch {
      setError('Failed to load properties.');
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { fetchProperties(); }, []);

  return (
    <div className="flex flex-col h-full gap-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <MapPin className="h-6 w-6 text-blue-600" />
            Property Map
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
            All properties with coordinates pinned on the Pakistan map.
          </p>
        </div>
        <button
          onClick={fetchProperties}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors text-gray-700 dark:text-gray-200"
        >
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
          Refresh
        </button>
      </div>

      {error && (
        <div className="px-4 py-3 bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-400 rounded-xl text-sm">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex-1 flex items-center justify-center min-h-[520px] bg-gray-100 dark:bg-gray-800 rounded-xl">
          <RefreshCw className="h-6 w-6 animate-spin text-gray-400" />
        </div>
      ) : (
        <PropertyMap properties={properties} />
      )}
    </div>
  );
}
