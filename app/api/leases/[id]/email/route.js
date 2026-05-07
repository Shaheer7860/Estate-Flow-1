import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { sendLeaseAgreementEmail } from '@/lib/email';

export async function POST(request, { params }) {
  try {
    const { id } = await params;

    const lease = await prisma.leases.findUnique({
      where: { id: parseInt(id) },
      include: {
        properties: {
          include: {
            users_properties_owner_idTousers: {
              select: { id: true, first_name: true, last_name: true, email: true },
            },
          },
        },
        users: { select: { id: true, first_name: true, last_name: true, email: true } },
      },
    });

    if (!lease) {
      return NextResponse.json({ error: 'Lease not found.' }, { status: 404 });
    }

    const tenant = lease.users;
    const owner  = lease.properties?.users_properties_owner_idTousers;

    const enriched = {
      ...lease,
      tenant,
      owner,
    };

    const results = [];

    if (tenant?.email) {
      await sendLeaseAgreementEmail({
        to:            tenant.email,
        recipientName: `${tenant.first_name} ${tenant.last_name}`,
        role:          'Tenant',
        lease:         enriched,
      });
      results.push(`Tenant (${tenant.email})`);
    }

    if (owner?.email) {
      await sendLeaseAgreementEmail({
        to:            owner.email,
        recipientName: `${owner.first_name} ${owner.last_name}`,
        role:          'Owner',
        lease:         enriched,
      });
      results.push(`Owner (${owner.email})`);
    }

    if (results.length === 0) {
      return NextResponse.json({ error: 'No valid email addresses found.' }, { status: 400 });
    }

    return NextResponse.json({ message: `Agreement sent to: ${results.join(', ')}` }, { status: 200 });
  } catch (error) {
    console.error('[lease/email]', error);
    return NextResponse.json({ error: error.message || 'Failed to send email.' }, { status: 500 });
  }
}
