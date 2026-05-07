import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const tenantId = searchParams.get('tenant_id');
    const status = searchParams.get('status');

    const where = {};
    if (tenantId) where.tenant_id = parseInt(tenantId);
    if (status) where.status = status;

    const leases = await prisma.leases.findMany({
      where,
      orderBy: { created_at: 'desc' },
      include: {
        properties: { select: { title: true, street_address: true, city: true, state: true } },
        users: { select: { first_name: true, last_name: true, email: true } },
        payments: { orderBy: { due_date: 'desc' } },
      },
    });

    return NextResponse.json(leases, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch leases:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { property_id, tenant_id, start_date, end_date, monthly_rent, security_deposit, contract_url, status } = body;

    if (!property_id || !tenant_id || !start_date || !end_date || !monthly_rent || !security_deposit) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const lease = await prisma.$transaction(async (tx) => {
      const created = await tx.leases.create({
        data: {
          property_id:      parseInt(property_id),
          tenant_id:        parseInt(tenant_id),
          start_date:       new Date(start_date),
          end_date:         new Date(end_date),
          monthly_rent:     parseFloat(monthly_rent),
          security_deposit: parseFloat(security_deposit),
          contract_url:     contract_url || null,
          status:           status || 'Active',
        },
      });
      await tx.properties.update({
        where: { id: parseInt(property_id) },
        data:  { status: 'Leased', updated_at: new Date() },
      });
      return created;
    });

    return NextResponse.json(lease, { status: 201 });
  } catch (error) {
    console.error('Failed to create lease:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
