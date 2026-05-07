import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const messages = await prisma.offer_messages.findMany({
      where: { offer_id: parseInt(id) },
      orderBy: { created_at: 'asc' },
      include: {
        users: { select: { first_name: true, last_name: true } },
      },
    });

    return NextResponse.json(messages, { status: 200 });
  } catch (error) {
    console.error('[offer/messages GET]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const { sender_id, sender_role, message_type, amount, content } = await request.json();

    if (!sender_id || !sender_role || !content?.trim()) {
      return NextResponse.json({ error: 'sender_id, sender_role and content are required.' }, { status: 400 });
    }

    const validRoles = ['Buyer', 'Owner'];
    const validTypes = ['Message', 'CounterOffer'];
    if (!validRoles.includes(sender_role)) {
      return NextResponse.json({ error: 'Invalid sender_role.' }, { status: 400 });
    }
    if (message_type && !validTypes.includes(message_type)) {
      return NextResponse.json({ error: 'Invalid message_type.' }, { status: 400 });
    }

    const offer = await prisma.property_offers.findUnique({ where: { id: parseInt(id) } });
    if (!offer) {
      return NextResponse.json({ error: 'Offer not found.' }, { status: 404 });
    }

    const message = await prisma.offer_messages.create({
      data: {
        offer_id:     parseInt(id),
        sender_id:    parseInt(sender_id),
        sender_role,
        message_type: message_type || 'Message',
        amount:       (message_type === 'CounterOffer' && amount) ? parseFloat(amount) : null,
        content:      content.trim(),
      },
      include: {
        users: { select: { first_name: true, last_name: true } },
      },
    });

    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    console.error('[offer/messages POST]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
