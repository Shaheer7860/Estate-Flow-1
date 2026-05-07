import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tenantId = parseInt(searchParams.get('tenantId'), 10);

    if (!tenantId || isNaN(tenantId)) {
      return NextResponse.json({ error: 'tenantId is required.' }, { status: 400 });
    }

    const transactions = await prisma.transactions.findMany({
      where: { payments: { payer_id: tenantId } },
      orderBy: { timestamp: 'desc' },
      include: {
        payments: {
          include: {
            leases: { include: { properties: { select: { title: true } } } },
          },
        },
      },
    });

    return NextResponse.json({ transactions }, { status: 200 });
  } catch (error) {
    console.error('[tenant/transactions]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
