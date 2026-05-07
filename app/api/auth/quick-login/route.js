import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';

/**
 * Generic login that accepts any valid user credentials without role enforcement.
 * Used for the inline property chat sign-in.
 */
export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const user = await prisma.users.findUnique({
      where: { email: email.toLowerCase().trim() },
      include: { roles: { select: { name: true } } },
    });

    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    return NextResponse.json({
      id:         user.id,
      first_name: user.first_name,
      last_name:  user.last_name,
      email:      user.email,
      role:       user.roles?.name ?? 'User',
    });
  } catch (error) {
    console.error('[quick-login]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
