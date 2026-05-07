import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

const PORTAL_TO_ROLE = {
  owner:  'Owner',
  tenant: 'Tenant',
  user:   'User',
};

export async function POST(request) {
  try {
    const { email, portal } = await request.json();
    if (!email || !portal) {
      return NextResponse.json({ error: 'email and portal required' }, { status: 400 });
    }

    const roleName = PORTAL_TO_ROLE[portal.toLowerCase()] ?? 'Tenant';
    const role = await prisma.roles.findFirst({ where: { name: roleName } });
    if (!role) {
      return NextResponse.json({ error: 'Role not found' }, { status: 404 });
    }

    const user = await prisma.users.update({
      where: { email },
      data:  { role_id: role.id },
      include: { roles: true },
    });

    return NextResponse.json({
      id:         user.id,
      email:      user.email,
      first_name: user.first_name,
      last_name:  user.last_name,
      role:       user.roles?.name,
    });
  } catch (err) {
    console.error('[update-google-role]', err);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
