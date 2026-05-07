import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { postRentCollection } from '@/lib/ledger';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const payer_id = searchParams.get('payer_id');
    const owner_id = searchParams.get('owner_id');
    const status   = searchParams.get('status');
    const lease_id = searchParams.get('lease_id');

    const where = {};
    if (payer_id) where.payer_id = parseInt(payer_id);
    if (status)   where.status   = status;
    if (lease_id) where.lease_id = parseInt(lease_id);

    if (owner_id) {
      where.leases = {
        properties: { owner_id: parseInt(owner_id) },
      };
    }

    const payments = await prisma.payments.findMany({
      where,
      orderBy: { due_date: 'desc' },
      include: {
        leases: {
          include: {
            properties: {
              select: {
                title: true, city: true, street_address: true,
                owner_id: true,
              },
            },
          },
        },
        users: { select: { id: true, first_name: true, last_name: true, email: true } },
      },
    });

    return NextResponse.json(payments, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch payments:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    let { lease_id, payer_id, amount_due, due_date } = body;

    if (!lease_id || !amount_due || !due_date) {
      return NextResponse.json({ error: 'lease_id, amount_due, and due_date are required.' }, { status: 400 });
    }

    // Auto-derive payer_id from the lease tenant if not explicitly supplied
    if (!payer_id) {
      const lease = await prisma.leases.findUnique({
        where:  { id: parseInt(lease_id) },
        select: { tenant_id: true },
      });
      if (!lease) return NextResponse.json({ error: 'Lease not found.' }, { status: 404 });
      payer_id = lease.tenant_id;
    }

    const paymentStatus = body.status || 'Pending';

    const payment = await prisma.payments.create({
      data: {
        lease_id:   parseInt(lease_id),
        payer_id:   parseInt(payer_id),
        amount_due: parseFloat(amount_due),
        due_date:   new Date(due_date),
        status:     paymentStatus,
      },
    });

    if (paymentStatus === 'Paid') {
      await postRentCollection({
        payment_id:   payment.id,
        amount:       payment.amount_due,
        payment_date: payment.due_date,
      }).catch(err => console.error('[ledger] rent collection post failed:', err));
    }

    return NextResponse.json(payment, { status: 201 });
  } catch (error) {
    console.error('Failed to create payment:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
