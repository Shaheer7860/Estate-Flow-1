import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tenantId = parseInt(searchParams.get('tenantId'), 10);

    if (!tenantId || isNaN(tenantId)) {
      return NextResponse.json({ error: 'tenantId is required.' }, { status: 400 });
    }

    const lease = await prisma.leases.findFirst({
      where: { tenant_id: tenantId, status: 'Active' },
      include: {
        properties: {
          include: {
            property_types: true,
            property_images: { where: { is_primary: true } },
          },
        },
      },
    });

    return NextResponse.json({ lease }, { status: 200 });
  } catch (error) {
    console.error('[tenant/lease]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
