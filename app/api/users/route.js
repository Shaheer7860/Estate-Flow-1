import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const role = searchParams.get('role');

    const where = { deleted_at: null };
    if (role) where.roles = { name: { equals: role } };

    const users = await prisma.users.findMany({
      where,
      orderBy: [{ first_name: 'asc' }, { last_name: 'asc' }],
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone_number: true,
        is_active: true,
        created_at: true,
        roles: { select: { id: true, name: true } },
      },
    });

    return NextResponse.json(users, { status: 200 });
  } catch (error) {
    console.error('Failed to fetch users:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const { first_name, last_name, email, password, phone_number, role_name } = await request.json();

    if (!first_name || !last_name || !email || !password || !role_name) {
      return NextResponse.json({ error: 'first_name, last_name, email, password, and role_name are required.' }, { status: 400 });
    }

    // Check email uniqueness
    const existing = await prisma.users.findUnique({ where: { email } });
    if (existing) {
      return NextResponse.json({ error: 'A user with this email already exists.' }, { status: 409 });
    }

    // Resolve role id from name
    const role = await prisma.roles.findFirst({ where: { name: role_name } });
    if (!role) {
      return NextResponse.json({ error: `Role "${role_name}" not found.` }, { status: 400 });
    }

    const password_hash = await bcrypt.hash(password, 10);

    const user = await prisma.users.create({
      data: {
        first_name,
        last_name,
        email,
        password_hash,
        phone_number: phone_number || null,
        role_id: role.id,
        is_active: true,
      },
      select: {
        id: true,
        first_name: true,
        last_name: true,
        email: true,
        phone_number: true,
        is_active: true,
        created_at: true,
        roles: { select: { id: true, name: true } },
      },
    });

    return NextResponse.json(user, { status: 201 });
  } catch (error) {
    console.error('Failed to create user:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
