import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import prisma from '@/lib/prisma';
import { writeAuditLog, getIp } from '@/lib/audit';

const PORTAL_ROLES = {
  admin:  'Admin',
  owner:  'Owner',
  tenant: 'Tenant',
};

export async function POST(request) {
  try {
    const { email, password, portal } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const user = await prisma.users.findUnique({
      where: { email },
      include: { roles: true },
    });

    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const actualRole = user.roles?.name;

    // If a portal is specified, enforce role match
    if (portal) {
      const expectedRole = PORTAL_ROLES[portal.toLowerCase()];
      if (expectedRole && actualRole !== expectedRole) {
        await writeAuditLog({
          userId: user.id,
          action: 'UNAUTHORIZED_ACCESS',
          entityType: 'auth',
          entityId: user.id,
          newValues: { portal, email, role_attempted: expectedRole, actual_role: actualRole },
          ipAddress: getIp(request),
        });
        return NextResponse.json(
          { error: `Access denied. This portal is for ${expectedRole}s only.` },
          { status: 403 }
        );
      }
    }

    if (!user.is_active) {
      return NextResponse.json({ error: 'Account is disabled. Contact an administrator.' }, { status: 401 });
    }

    const isValid = await bcrypt.compare(password, user.password_hash).catch(() => false);

    if (!isValid) {
      await writeAuditLog({
        userId: user.id,
        action: 'LOGIN_FAILED',
        entityType: 'auth',
        entityId: user.id,
        newValues: { portal: portal || actualRole?.toLowerCase(), email, reason: 'wrong_password' },
        ipAddress: getIp(request),
      });
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    await writeAuditLog({
      userId: user.id,
      action: 'LOGIN_SUCCESS',
      entityType: 'auth',
      entityId: user.id,
      newValues: { portal: portal || actualRole?.toLowerCase(), email },
      ipAddress: getIp(request),
    });

    return NextResponse.json({
      message: 'Login successful.',
      user: {
        id:           user.id,
        email:        user.email,
        first_name:   user.first_name,
        last_name:    user.last_name,
        phone_number: user.phone_number,
        role:         actualRole,
        is_active:    user.is_active,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('[auth/login]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
