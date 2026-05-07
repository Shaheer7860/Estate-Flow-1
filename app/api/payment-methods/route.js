import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get('user_id');

    if (!userId) {
      return NextResponse.json({ error: 'user_id is required.' }, { status: 400 });
    }

    const methods = await prisma.payment_methods.findMany({
      where: { user_id: parseInt(userId) },
      orderBy: { created_at: 'desc' },
    });

    return NextResponse.json(methods, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch payment methods:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const { user_id, provider, token_reference, card_last_four, expiry_date } = body;

    if (!user_id || !provider || !token_reference) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const method = await prisma.payment_methods.create({
      data: {
        user_id: parseInt(user_id),
        provider,
        token_reference,
        card_last_four: card_last_four || null,
        expiry_date: expiry_date || null,
      },
    });

    return NextResponse.json(method, { status: 201 });
  } catch (error) {
    console.error('Failed to create payment method:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
