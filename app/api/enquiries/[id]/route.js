import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request, { params }) {
  try {
    const { id } = await params;
    const enquiry = await prisma.enquiries.findUnique({
      where: { id: parseInt(id) },
      include: {
        properties: { select: { id: true, title: true, city: true, state: true } },
        users: { select: { first_name: true, last_name: true, email: true, phone_number: true } },
      },
    });
    if (!enquiry) return NextResponse.json({ error: 'Enquiry not found.' }, { status: 404 });
    return NextResponse.json(enquiry, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch enquiry:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status } = body;

    if (!status) return NextResponse.json({ error: 'status is required.' }, { status: 400 });

    const updated = await prisma.enquiries.update({
      where: { id: parseInt(id) },
      data: { status },
    });
    return NextResponse.json(updated, { status: 200 });
  } catch (error) {
    console.error('Failed to update enquiry:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
