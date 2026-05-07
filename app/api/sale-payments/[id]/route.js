import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { sendSalePaymentSellerNotificationEmail, sendSaleInvoiceEmail } from '@/lib/email';

const include = {
  properties: { select: { title: true, city: true, state: true, base_price: true } },
  buyer:  { select: { id: true, first_name: true, last_name: true, email: true } },
  seller: { select: { id: true, first_name: true, last_name: true, email: true } },
};

export async function GET(request, { params }) {
  const { id } = await params;
  const sp = await prisma.sale_payments.findUnique({ where: { id: parseInt(id) }, include });
  if (!sp) return NextResponse.json({ error: 'Not found.' }, { status: 404 });
  return NextResponse.json(sp);
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { action, payment_type, payment_method_id, notes } = body;

    const sp = await prisma.sale_payments.findUnique({ where: { id: parseInt(id) }, include });
    if (!sp) return NextResponse.json({ error: 'Not found.' }, { status: 404 });

    // ── Buyer submits payment ──
    if (action === 'submit_payment') {
      if (sp.status !== 'Pending_Buyer_Payment') {
        return NextResponse.json({ error: 'Payment already submitted.' }, { status: 400 });
      }
      const updated = await prisma.sale_payments.update({
        where: { id: parseInt(id) },
        data: {
          status: 'Pending_Seller_Approval',
          payment_type: payment_type || sp.payment_type,
          payment_method_id: payment_method_id ? parseInt(payment_method_id) : null,
          notes: notes || null,
          paid_at: new Date(),
          updated_at: new Date(),
        },
        include,
      });
      sendSalePaymentSellerNotificationEmail({
        buyer: updated.buyer, seller: updated.seller,
        property: updated.properties, salePayment: updated,
      }).catch(console.error);
      return NextResponse.json(updated);
    }

    // ── Seller approves ──
    if (action === 'approve') {
      if (sp.status !== 'Pending_Seller_Approval') {
        return NextResponse.json({ error: 'Nothing to approve.' }, { status: 400 });
      }
      const now = new Date();
      const updated = await prisma.sale_payments.update({
        where: { id: parseInt(id) },
        data: { status: 'Approved', approved_at: now, updated_at: now },
        include,
      });
      // Mark property as Sold + set buyer_id
      await prisma.properties.update({
        where: { id: sp.property_id },
        data: { status: 'Sold', buyer_id: sp.buyer_id },
      });
      // Send invoice to both
      const emailData = {
        buyer: updated.buyer, seller: updated.seller,
        property: updated.properties, salePayment: updated,
      };
      await Promise.allSettled([
        sendSaleInvoiceEmail({ recipient: updated.buyer,  ...emailData }),
        sendSaleInvoiceEmail({ recipient: updated.seller, ...emailData }),
      ]);
      return NextResponse.json(updated);
    }

    // ── Seller rejects ──
    if (action === 'reject') {
      const updated = await prisma.sale_payments.update({
        where: { id: parseInt(id) },
        data: { status: 'Rejected', notes: notes || sp.notes, updated_at: new Date() },
        include,
      });
      return NextResponse.json(updated);
    }

    return NextResponse.json({ error: 'Invalid action.' }, { status: 400 });
  } catch (err) {
    console.error('sale-payments PATCH error:', err);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
