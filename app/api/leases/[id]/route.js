import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const lease = await prisma.leases.findUnique({
      where: { id: parseInt(id) },
      include: {
        properties: { select: { id: true, title: true, street_address: true, city: true, state: true } },
        users: { select: { id: true, first_name: true, last_name: true, email: true } },
        payments: { orderBy: { due_date: 'desc' } },
      },
    });
    if (!lease) return NextResponse.json({ error: 'Lease not found.' }, { status: 404 });
    return NextResponse.json(lease, { status: 200 });
  } catch (error) {
    console.error('[leases/id GET]', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, monthly_rent, end_date } = body;

    const data = { updated_at: new Date() };
    if (status)       data.status       = status;
    if (monthly_rent) data.monthly_rent = parseFloat(monthly_rent);
    if (end_date)     data.end_date     = new Date(end_date);

    if (Object.keys(data).length === 1) {
      return NextResponse.json({ error: 'No fields to update.' }, { status: 400 });
    }

    const updated = await prisma.leases.update({
      where: { id: parseInt(id) },
      data,
    });

    if (status === 'Terminated' || status === 'Expired') {
      await prisma.properties.updateMany({
        where: { id: updated.property_id, status: 'Leased' },
        data:  { status: 'Available', updated_at: new Date() },
      });
    }

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error('[leases/id PATCH]', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const leaseId = parseInt(id);

    const lease = await prisma.leases.findUnique({
      where: { id: leaseId },
      select: { id: true, property_id: true, status: true },
    });
    if (!lease) return NextResponse.json({ error: 'Lease not found.' }, { status: 404 });

    await prisma.$transaction(async (tx) => {
      const payments = await tx.payments.findMany({
        where: { lease_id: leaseId },
        select: { id: true },
      });
      const paymentIds = payments.map(p => p.id);
      if (paymentIds.length > 0) {
        await tx.transactions.deleteMany({ where: { payment_id: { in: paymentIds } } });
        await tx.payments.deleteMany({ where: { id: { in: paymentIds } } });
      }
      await tx.leases.delete({ where: { id: leaseId } });

      if (lease.status === 'Active') {
        await tx.properties.updateMany({
          where: { id: lease.property_id, status: 'Leased' },
          data:  { status: 'Available', updated_at: new Date() },
        });
      }
    });

    return NextResponse.json({ message: 'Lease deleted.' }, { status: 200 });
  } catch (error) {
    console.error('[leases/id DELETE]', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
