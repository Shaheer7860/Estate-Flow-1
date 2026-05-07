import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import prisma from '@/lib/prisma';

/**
 * POST { name, email }
 * Finds an existing user by email or creates a new one (role=User).
 * No password required — session is stored client-side.
 */
export async function POST(request) {
  try {
    const { name, email } = await request.json();

    if (!name?.trim() || !email?.trim()) {
      return NextResponse.json({ error: 'Name and email are required.' }, { status: 400 });
    }

    const cleanEmail = email.trim().toLowerCase();
    const cleanName  = name.trim();

    let user = await prisma.users.findUnique({
      where: { email: cleanEmail },
      include: { roles: { select: { name: true } } },
    });

    if (!user) {
      const parts      = cleanName.split(' ');
      const first_name = parts[0];
      const last_name  = parts.slice(1).join(' ') || '-';
      const dummyHash  = await bcrypt.hash(crypto.randomUUID(), 10);

      const userRole = await prisma.roles.findFirst({ where: { name: 'User' } });

      user = await prisma.users.create({
        data: {
          first_name,
          last_name,
          email:         cleanEmail,
          password_hash: dummyHash,
          role_id:       userRole?.id ?? 12,
        },
        include: { roles: { select: { name: true } } },
      });
    }

    return NextResponse.json({
      id:         user.id,
      first_name: user.first_name,
      last_name:  user.last_name,
      email:      user.email,
      role:       user.roles?.name ?? 'User',
    });
  } catch (error) {
    console.error('[guest-session]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
