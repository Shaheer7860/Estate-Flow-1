import Navbar from '@/components/Navbar';
import PublicPropertyMapClient from '@/components/PublicPropertyMapClient';
import prisma from '@/lib/prisma';
import Link from 'next/link';
import { ArrowLeft, MapPin } from 'lucide-react';

async function getProperties() {
  try {
    const data = await prisma.properties.findMany({
      where: { status: 'Available', deleted_at: null },
      orderBy: { created_at: 'desc' },
      include: {
        property_images: { where: { is_primary: true } },
      },
    });
    return JSON.parse(JSON.stringify(data));
  } catch { return []; }
}

export default async function PropertiesMapPage() {
  const properties = await getProperties();
  const pinned = properties.filter(p => p.latitude && p.longitude).length;

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Link href="/properties"
              className="flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-900 transition-colors">
              <ArrowLeft className="h-4 w-4" /> Properties
            </Link>
            <div className="flex items-center gap-2">
              <MapPin className="h-5 w-5 text-indigo-600" />
              <h1 className="text-xl font-bold text-gray-900">Properties Map</h1>
            </div>
          </div>
          <p className="text-sm text-gray-400">
            {pinned} of {properties.length} properties pinned
          </p>
        </div>

        <PublicPropertyMapClient properties={properties} />
      </main>
    </div>
  );
}
