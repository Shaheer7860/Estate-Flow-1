import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tenantId = parseInt(searchParams.get('tenantId'), 10);

    if (!tenantId || isNaN(tenantId)) {
      return NextResponse.json({ error: 'tenantId is required.' }, { status: 400 });
    }

    const [activeLease, pendingPayments, recentTransactions] = await Promise.all([
      prisma.leases.findFirst({
        where: { tenant_id: tenantId, status: 'Active' },
        include: {
          properties: {
            select: { title: true, street_address: true, city: true, state: true },
          },
        },
      }),
      prisma.payments.count({
        where: { payer_id: tenantId, status: { in: ['Pending', 'Overdue'] } },
      }),
      prisma.transactions.findMany({
        take: 5,
        orderBy: { timestamp: 'desc' },
        where: { payments: { payer_id: tenantId } },
        include: {
          payments: {
            include: {
              leases: { include: { properties: { select: { title: true } } } },
            },
          },
        },
      }),
    ]);

    return NextResponse.json(
      { activeLease, pendingPayments, recentTransactions },
      { status: 200 }
    );
  } catch (error) {
    console.error('[tenant/dashboard]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
