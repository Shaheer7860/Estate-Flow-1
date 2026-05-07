import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { sendSalePaymentRequestEmail } from '@/lib/email';

const include = {
  properties: { select: { title: true, city: true, state: true, base_price: true, status: true } },
  buyer:  { select: { id: true, first_name: true, last_name: true, email: true } },
  seller: { select: { id: true, first_name: true, last_name: true, email: true } },
};

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const buyer_id  = searchParams.get('buyer_id');
    const seller_id = searchParams.get('seller_id');
    const property_id = searchParams.get('property_id');

    const where = {};
    if (buyer_id)    where.buyer_id    = parseInt(buyer_id);
    if (seller_id)   where.seller_id   = parseInt(seller_id);
    if (property_id) where.property_id = parseInt(property_id);

    const records = await prisma.sale_payments.findMany({
      where,
      include,
      orderBy: { created_at: 'desc' },
    });
    return NextResponse.json(records, { status: 200 });
  } catch (err) {
    console.error('sale-payments GET error:', err);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { property_id, buyer_id, seller_id, amount, payment_type, offer_id } = body;

    if (!property_id || !buyer_id || !seller_id || !amount) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const sp = await prisma.sale_payments.create({
      data: {
        property_id:  parseInt(property_id),
        buyer_id:     parseInt(buyer_id),
        seller_id:    parseInt(seller_id),
        amount:       parseFloat(amount),
        payment_type: payment_type || 'Card',
        offer_id:     offer_id ? parseInt(offer_id) : null,
        status:       'Pending_Buyer_Payment',
      },
      include,
    });

    // Notify buyer
    sendSalePaymentRequestEmail({
      buyer:       sp.buyer,
      seller:      sp.seller,
      property:    sp.properties,
      salePayment: sp,
    }).catch(console.error);

    return NextResponse.json(sp, { status: 201 });
  } catch (err) {
    console.error('sale-payments POST error:', err);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
