import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';

const PORTAL_ROLES = ['Admin', 'Owner', 'Tenant'];

export async function POST(request) {
  try {
    const { email, password } = await request.json();

    if (!email?.trim() || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const user = await prisma.users.findUnique({
      where:   { email: email.trim().toLowerCase() },
      include: { roles: { select: { name: true } } },
    });

    if (!user) {
      return NextResponse.json({ error: 'No account found with that email.' }, { status: 404 });
    }

    if (PORTAL_ROLES.includes(user.roles?.name)) {
      return NextResponse.json(
        { error: 'This account uses the staff portal. Please sign in at /auth/login.' },
        { status: 403 },
      );
    }

    const valid = await bcrypt.compare(password, user.password_hash);
    if (!valid) {
      return NextResponse.json({ error: 'Incorrect password.' }, { status: 401 });
    }

    return NextResponse.json({
      id:         user.id,
      first_name: user.first_name,
      last_name:  user.last_name,
      email:      user.email,
      role:       user.roles?.name ?? 'User',
    });
  } catch (error) {
    console.error('[user-login]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
