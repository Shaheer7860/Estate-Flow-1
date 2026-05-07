import Navbar from '@/components/Navbar';
import LandingCinematic from '@/components/LandingCinematic';
import prisma from '@/lib/prisma';

async function getProperties() {
  try {
    const properties = await prisma.properties.findMany({
      where: { status: { in: ['Available', 'Leased', 'Pending'] }, deleted_at: null },
      take: 3,
      orderBy: { created_at: 'desc' },
      include: {
        property_types: true,
        property_images: { where: { is_primary: true } },
      },
    });
    return { data: JSON.parse(JSON.stringify(properties)) };
  } catch (error) {
    console.error('Error fetching properties:', error);
    return { data: [] };
  }
}

export default async function Home() {
  const { data: properties } = await getProperties();

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      <Navbar />
      <LandingCinematic properties={properties} />
    </div>
  );
}
