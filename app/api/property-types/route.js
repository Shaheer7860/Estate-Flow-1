import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET() {
  try {
    const types = await prisma.property_types.findMany({ orderBy: { name: 'asc' } });
    return NextResponse.json(types, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch property types:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
