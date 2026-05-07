import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(request.url);
    const senderId = searchParams.get('sender_id');

    const where = { property_id: parseInt(id) };
    if (senderId) {
      where.OR = [
        { sender_id: parseInt(senderId) },
        { is_owner: true },
      ];
    }

    const messages = await prisma.property_messages.findMany({
      where,
      orderBy: { created_at: 'asc' },
      include: {
        users: { select: { first_name: true, last_name: true } },
      },
    });

    return NextResponse.json(messages);
  } catch (error) {
    console.error('[property chat GET]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const { sender_id, sender_name, is_owner, content } = await request.json();

    if (!sender_id || !content?.trim()) {
      return NextResponse.json({ error: 'sender_id and content are required.' }, { status: 400 });
    }

    const property = await prisma.properties.findUnique({ where: { id: parseInt(id) } });
    if (!property) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    const message = await prisma.property_messages.create({
      data: {
        property_id: parseInt(id),
        sender_id:   parseInt(sender_id),
        sender_name: sender_name ?? null,
        is_owner:    Boolean(is_owner),
        content:     content.trim(),
      },
      include: {
        users: { select: { first_name: true, last_name: true } },
      },
    });

    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    console.error('[property chat POST]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
