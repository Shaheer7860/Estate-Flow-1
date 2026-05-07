import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get('property_id');
    const status     = searchParams.get('status');
    const ownerId    = searchParams.get('owner_id');
    const buyerId    = searchParams.get('buyer_id');

    const where = {};
    if (propertyId) where.property_id = parseInt(propertyId);
    if (status)     where.status      = status;
    if (ownerId)    where.properties  = { owner_id: parseInt(ownerId) };
    if (buyerId)    where.buyer_id    = parseInt(buyerId);

    const offers = await prisma.property_offers.findMany({
      where,
      orderBy: { created_at: 'desc' },
      include: {
        properties: { select: { id: true, title: true, city: true, status: true, base_price: true } },
        users:      { select: { first_name: true, last_name: true, email: true } },
      },
    });

    return NextResponse.json(offers, { status: 200 });
  } catch (error) {
    console.error('[offers GET]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { property_id, buyer_id, buyer_name, buyer_email, buyer_phone, offer_amount, message } = body;

    if (!property_id || !offer_amount) {
      return NextResponse.json({ error: 'property_id and offer_amount are required.' }, { status: 400 });
    }
    if (!buyer_id && !buyer_email) {
      return NextResponse.json({ error: 'Contact information (email) is required.' }, { status: 400 });
    }

    const property = await prisma.properties.findUnique({
      where:  { id: parseInt(property_id) },
      select: { listing_type: true, status: true },
    });

    if (!property) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }
    if (property.listing_type === 'For_Rent') {
      return NextResponse.json({ error: 'This property is not listed for sale.' }, { status: 400 });
    }
    if (property.status === 'Sold') {
      return NextResponse.json({ error: 'This property has already been sold.' }, { status: 400 });
    }

    const offer = await prisma.property_offers.create({
      data: {
        property_id:  parseInt(property_id),
        buyer_id:     buyer_id     ? parseInt(buyer_id) : null,
        buyer_name:   buyer_name   || null,
        buyer_email:  buyer_email  || null,
        buyer_phone:  buyer_phone  || null,
        offer_amount: parseFloat(offer_amount),
        message:      message      || null,
        status:       'Pending',
      },
    });

    return NextResponse.json(offer, { status: 201 });
  } catch (error) {
    console.error('[offers POST]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
