import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const userId = parseInt(id);

    const user = await prisma.users.findUnique({
      where: { id: userId },
      include: { roles: { select: { name: true } } },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found.' }, { status: 404 });
    }
    if (user.roles?.name === 'Admin') {
      return NextResponse.json({ error: 'Cannot delete an Admin account.' }, { status: 403 });
    }

    await prisma.$transaction(async (tx) => {

      // ── 1. Properties owned by this user ──────────────────────────────
      const ownedProps = await tx.properties.findMany({
        where:  { owner_id: userId },
        select: { id: true },
      });
      const ownedPropIds = ownedProps.map(p => p.id);

      if (ownedPropIds.length > 0) {
        // Leases on owned properties → payments → transactions
        const propLeases = await tx.leases.findMany({
          where:  { property_id: { in: ownedPropIds } },
          select: { id: true },
        });
        const propLeaseIds = propLeases.map(l => l.id);

        if (propLeaseIds.length > 0) {
          const propLeasePayments = await tx.payments.findMany({
            where:  { lease_id: { in: propLeaseIds } },
            select: { id: true },
          });
          const propLeasePaymentIds = propLeasePayments.map(p => p.id);

          if (propLeasePaymentIds.length > 0) {
            await tx.transactions.deleteMany({ where: { payment_id: { in: propLeasePaymentIds } } });
            await tx.payments.deleteMany({ where: { id: { in: propLeasePaymentIds } } });
          }
          await tx.leases.deleteMany({ where: { id: { in: propLeaseIds } } });
        }

        // Delete owned properties (DB cascades: enquiries, property_amenities,
        // property_images, reviews, property_offers → offer_messages, property_messages)
        await tx.properties.deleteMany({ where: { id: { in: ownedPropIds } } });
      }

      // ── 2. Nullify manager_id where user was property manager ──────────
      await tx.properties.updateMany({
        where: { manager_id: userId },
        data:  { manager_id: null },
      });

      // ── 3. Leases where user is tenant ────────────────────────────────
      const tenantLeases = await tx.leases.findMany({
        where:  { tenant_id: userId },
        select: { id: true },
      });
      const tenantLeaseIds = tenantLeases.map(l => l.id);

      if (tenantLeaseIds.length > 0) {
        const tenantPayments = await tx.payments.findMany({
          where:  { lease_id: { in: tenantLeaseIds } },
          select: { id: true },
        });
        const tenantPaymentIds = tenantPayments.map(p => p.id);

        if (tenantPaymentIds.length > 0) {
          await tx.transactions.deleteMany({ where: { payment_id: { in: tenantPaymentIds } } });
          await tx.payments.deleteMany({ where: { id: { in: tenantPaymentIds } } });
        }
        await tx.leases.deleteMany({ where: { id: { in: tenantLeaseIds } } });
      }

      // ── 4. Remaining payments (payer_id) ──────────────────────────────
      const userPayments = await tx.payments.findMany({
        where:  { payer_id: userId },
        select: { id: true },
      });
      const userPaymentIds = userPayments.map(p => p.id);

      if (userPaymentIds.length > 0) {
        await tx.transactions.deleteMany({ where: { payment_id: { in: userPaymentIds } } });
        await tx.payments.deleteMany({ where: { id: { in: userPaymentIds } } });
      }

      // ── 5. Enquiries as prospect on other properties ───────────────────
      await tx.enquiries.deleteMany({ where: { prospect_id: userId } });

      // ── 6. Property offers as buyer (nullify buyer_id, buyer_id is nullable) ─
      await tx.property_offers.updateMany({
        where: { buyer_id: userId },
        data:  { buyer_id: null },
      });

      // ── 7. Nullify audit_logs user_id ─────────────────────────────────
      await tx.audit_logs.updateMany({
        where: { user_id: userId },
        data:  { user_id: null },
      });

      // ── 8. Hard-delete the user ────────────────────────────────────────
      // DB cascades remaining: payment_methods, reviews,
      // offer_messages (sender), property_messages (sender)
      await tx.users.delete({ where: { id: userId } });
    });

    return NextResponse.json({ message: 'User and all related data deleted.' }, { status: 200 });
  } catch (error) {
    console.error('[DELETE /api/users/[id]]', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { role_id, is_active } = body;

    const data = {};
    if (role_id !== undefined) data.role_id = parseInt(role_id);
    if (is_active !== undefined) data.is_active = Boolean(is_active);
    data.updated_at = new Date();

    const user = await prisma.users.update({
      where: { id: parseInt(id) },
      data,
      include: { roles: true },
    });

    return NextResponse.json(user, { status: 200 });
  } catch (error) {
    console.error('Failed to update user:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const user = await prisma.users.findUnique({
      where: { id: parseInt(id) },
      include: { roles: true },
    });

    if (!user) {
      return NextResponse.json({ error: 'User not found.' }, { status: 404 });
    }

    const { password_hash, ...safeUser } = user;
    return NextResponse.json(safeUser, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch user:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
