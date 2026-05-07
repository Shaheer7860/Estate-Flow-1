import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function POST(request) {
  try {
    const body = await request.json();
    const { property_id, prospect_id, message } = body;

    if (!property_id || !message) {
      return NextResponse.json({ error: 'property_id and message are required.' }, { status: 400 });
    }

    const enquiry = await prisma.enquiries.create({
      data: {
        property_id: parseInt(property_id),
        prospect_id: prospect_id ? parseInt(prospect_id) : null,
        message,
        status: 'New',
      },
    });

    return NextResponse.json(enquiry, { status: 201 });
  } catch (error) {
    console.error('Failed to create enquiry:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get('status');

    const enquiries = await prisma.enquiries.findMany({
      where: status ? { status } : {},
      orderBy: { created_at: 'desc' },
      include: {
        properties: { select: { title: true } },
        users: { select: { first_name: true, last_name: true, email: true, phone_number: true } },
      },
    });

    return NextResponse.json(enquiries, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch enquiries:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
