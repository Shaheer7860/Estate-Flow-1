import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    if (!id) return NextResponse.json({ error: 'id is required.' }, { status: 400 });

    const user = await prisma.users.findUnique({
      where: { id: parseInt(id) },
      include: { roles: { select: { name: true } } },
    });

    if (!user) return NextResponse.json({ error: 'Not found.' }, { status: 404 });

    return NextResponse.json({
      id:         user.id,
      first_name: user.first_name,
      last_name:  user.last_name,
      email:      user.email,
      role:       user.roles?.name ?? 'User',
    });
  } catch (error) {
    console.error('[user/profile]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
