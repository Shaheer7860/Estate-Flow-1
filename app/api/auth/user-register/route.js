import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';

const PORTAL_ROLES = ['Admin', 'Owner', 'Tenant'];

export async function POST(request) {
  try {
    const { first_name, last_name, email, password } = await request.json();

    if (!first_name?.trim() || !email?.trim() || !password) {
      return NextResponse.json({ error: 'First name, email and password are required.' }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: 'Password must be at least 6 characters.' }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    const existing   = await prisma.users.findUnique({
      where:   { email: cleanEmail },
      include: { roles: { select: { name: true } } },
    });

    const hash = await bcrypt.hash(password, 10);

    if (existing) {
      if (PORTAL_ROLES.includes(existing.roles?.name)) {
        return NextResponse.json(
          { error: 'This email is registered with a staff portal account. Please use the portal login.' },
          { status: 409 },
        );
      }
      // Guest account upgrading to full account — set their password
      const updated = await prisma.users.update({
        where:   { id: existing.id },
        data:    { password_hash: hash, first_name: first_name.trim(), last_name: last_name?.trim() || '-', updated_at: new Date() },
        include: { roles: { select: { name: true } } },
      });
      return NextResponse.json({
        id:         updated.id,
        first_name: updated.first_name,
        last_name:  updated.last_name,
        email:      updated.email,
        role:       updated.roles?.name ?? 'User',
      });
    }

    const userRole = await prisma.roles.findFirst({ where: { name: 'User' } });
    const user     = await prisma.users.create({
      data: {
        first_name:    first_name.trim(),
        last_name:     last_name?.trim() || '-',
        email:         cleanEmail,
        password_hash: hash,
        role_id:       userRole?.id ?? 12,
      },
      include: { roles: { select: { name: true } } },
    });

    return NextResponse.json({
      id:         user.id,
      first_name: user.first_name,
      last_name:  user.last_name,
      email:      user.email,
      role:       user.roles?.name ?? 'User',
    }, { status: 201 });
  } catch (error) {
    console.error('[user-register]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
