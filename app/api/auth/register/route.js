import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';

// Only these roles may self-register. Admin accounts must be created by an existing Admin.
const SELF_REGISTER_ROLES = ['Tenant', 'Owner'];

export async function POST(request) {
  try {
    const { first_name, last_name, email, phone_number, password, role = 'Tenant' } = await request.json();

    if (!first_name?.trim() || !last_name?.trim() || !email?.trim() || !password) {
      return NextResponse.json({ error: 'First name, last name, email, and password are required.' }, { status: 400 });
    }

    if (password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters.' }, { status: 400 });
    }

    if (!SELF_REGISTER_ROLES.includes(role)) {
      return NextResponse.json({ error: `Self-registration is not available for the '${role}' role.` }, { status: 400 });
    }

    const existing = await prisma.users.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }

    const userRole = await prisma.roles.findUnique({ where: { name: role } });
    if (!userRole) {
      return NextResponse.json({ error: 'Invalid role specified.' }, { status: 400 });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const user = await prisma.users.create({
      data: {
        first_name: first_name.trim(),
        last_name:  last_name.trim(),
        email:      email.trim().toLowerCase(),
        phone_number: phone_number?.trim() || null,
        password_hash,
        role_id:   userRole.id,
        is_active: true,
      },
      include: { roles: true },
    });

    return NextResponse.json({
      message: 'Registration successful.',
      user: {
        id:         user.id,
        email:      user.email,
        first_name: user.first_name,
        last_name:  user.last_name,
        role:       user.roles.name,
        is_active:  user.is_active,
      },
    }, { status: 201 });

  } catch (error) {
    console.error('[auth/register]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
