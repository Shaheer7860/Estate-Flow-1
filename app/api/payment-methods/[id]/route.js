import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;

    await prisma.payment_methods.delete({
      where: { id: parseInt(id) },
    });

    return NextResponse.json({ message: 'Payment method deleted.' }, { status: 200 });
  } catch (error) {
    console.error('Failed to delete payment method:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
