import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { postRentCollection } from '@/lib/ledger';
import {
  sendPaymentConfirmationEmail,
  sendOwnerPaymentApprovalEmail,
  sendPaymentInvoiceEmail,
} from '@/lib/email';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const payment = await prisma.payments.findUnique({
      where: { id: parseInt(id) },
      include: {
        leases: { include: { properties: { select: { title: true, city: true } } } },
        users:  { select: { first_name: true, last_name: true, email: true } },
      },
    });
    if (!payment) return NextResponse.json({ error: 'Payment not found.' }, { status: 404 });
    return NextResponse.json(payment, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch payment:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { action, status, amount_paid, payment_method_id } = body;

    const paymentId = parseInt(id);

    /* ── Action: tenant submits payment ── */
    if (action === 'pay') {
      const existing = await prisma.payments.findUnique({
        where: { id: paymentId },
        include: {
          leases: {
            include: {
              properties: {
                include: {
                  users_properties_owner_idTousers: {
                    select: { id: true, first_name: true, last_name: true, email: true },
                  },
                },
              },
            },
          },
          users: { select: { id: true, first_name: true, last_name: true, email: true } },
        },
      });

      if (!existing) return NextResponse.json({ error: 'Payment not found.' }, { status: 404 });
      if (!['Pending', 'Overdue'].includes(existing.status)) {
        return NextResponse.json({ error: 'Payment cannot be paid in its current state.' }, { status: 400 });
      }

      const updated = await prisma.payments.update({
        where: { id: paymentId },
        data: {
          status:            'Pending_Owner_Approval',
          amount_paid:       existing.amount_due,
          paid_at:           new Date(),
          payment_method_id: payment_method_id ? parseInt(payment_method_id) : null,
          updated_at:        new Date(),
        },
      });

      const property = existing.leases.properties;
      const tenant   = existing.users;
      const owner    = property.users_properties_owner_idTousers;

      await Promise.allSettled([
        sendPaymentConfirmationEmail({ tenant, owner, property, payment: existing }),
        sendOwnerPaymentApprovalEmail({ tenant, owner, property, payment: existing }),
      ]);

      return NextResponse.json(updated, { status: 200 });
    }

    /* ── Action: owner approves payment ── */
    if (action === 'owner_approve') {
      const existing = await prisma.payments.findUnique({
        where: { id: paymentId },
        include: {
          leases: {
            include: {
              properties: {
                include: {
                  users_properties_owner_idTousers: {
                    select: { id: true, first_name: true, last_name: true, email: true },
                  },
                },
              },
            },
          },
          users: { select: { id: true, first_name: true, last_name: true, email: true } },
        },
      });

      if (!existing) return NextResponse.json({ error: 'Payment not found.' }, { status: 404 });
      if (existing.status !== 'Pending_Owner_Approval') {
        return NextResponse.json({ error: 'Only payments awaiting approval can be approved.' }, { status: 400 });
      }

      const updated = await prisma.payments.update({
        where: { id: paymentId },
        data:  { status: 'Paid', updated_at: new Date() },
      });

      const property = existing.leases.properties;
      const tenant   = existing.users;
      const owner    = property.users_properties_owner_idTousers;

      await postRentCollection({
        payment_id:   paymentId,
        amount:       Number(existing.amount_due),
        payment_date: existing.paid_at || new Date(),
      }).catch(err => console.error('[ledger] rent collection post failed:', err));

      await Promise.allSettled([
        sendPaymentInvoiceEmail({ tenant, owner, property, payment: existing, forOwner: false }),
        sendPaymentInvoiceEmail({ tenant, owner, property, payment: existing, forOwner: true }),
      ]);

      return NextResponse.json(updated, { status: 200 });
    }

    /* ── Default: plain field update (admin use) ── */
    const data = {};
    if (status)                       data.status      = status;
    if (amount_paid !== undefined)    data.amount_paid = parseFloat(amount_paid);

    if (Object.keys(data).length === 0) {
      return NextResponse.json({ error: 'No fields to update.' }, { status: 400 });
    }

    const updated = await prisma.payments.update({
      where: { id: paymentId },
      data:  { ...data, updated_at: new Date() },
    });

    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error('Failed to update payment:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
