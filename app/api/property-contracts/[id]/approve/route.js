import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { sendContractEmail } from '@/lib/email';

function generateTempPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let p = 'Flow@';
  for (let i = 0; i < 6; i++) p += chars[Math.floor(Math.random() * chars.length)];
  return p;
}

function addMonths(date, n) {
  const d = new Date(date);
  d.setMonth(d.getMonth() + n);
  return d;
}

async function generatePayments(tx, leaseId, tenantId, monthlyRent, startDate, endDate, frequency) {
  const step = frequency === 'Yearly' ? 12 : frequency === 'Quarterly' ? 3 : 1;
  const amount = parseFloat(monthlyRent) * step;
  const records = [];
  let current = new Date(startDate);
  const end = new Date(endDate);
  while (current <= end) {
    records.push({ lease_id: leaseId, payer_id: tenantId, amount_due: amount, due_date: new Date(current), status: 'Pending' });
    current = addMonths(current, step);
  }
  if (records.length > 0) await tx.payments.createMany({ data: records });
}

export async function POST(request, { params }) {
  try {
    const { id } = await params;
    const { admin_notes } = await request.json().catch(() => ({}));

    const contract = await prisma.property_contracts.findUnique({
      where: { id: parseInt(id) },
      include: {
        properties: {
          include: {
            users_properties_owner_idTousers: {
              select: { id: true, first_name: true, last_name: true, email: true },
            },
          },
        },
      },
    });

    if (!contract) return NextResponse.json({ error: 'Contract not found.' }, { status: 404 });
    if (contract.status !== 'pending') return NextResponse.json({ error: 'Contract is not pending.' }, { status: 409 });

    const property = contract.properties;
    const owner    = property.users_properties_owner_idTousers;

    // Sale contracts: require buyer payment approval before admin can finalise
    if (contract.type === 'sale') {
      const approvedPayment = await prisma.sale_payments.findFirst({
        where: { property_id: contract.property_id, status: 'Approved' },
      });
      if (!approvedPayment) {
        return NextResponse.json({
          error: 'Cannot approve: the buyer has not yet completed payment or the seller has not yet approved it. The sale payment must be fully approved before finalising this contract.',
        }, { status: 403 });
      }
    }

    const tempPassword = generateTempPassword();
    const roleName     = contract.type === 'sale' ? 'Owner' : 'Tenant';

    let newUser;
    let isNewUser = false;
    const [nameParts] = [contract.party_name.trim().split(/\s+/)];
    const firstName = nameParts[0] || contract.party_name;
    const lastName  = nameParts.slice(1).join(' ') || '-';

    await prisma.$transaction(async (tx) => {
      const existingUser = await tx.users.findFirst({
        where: { email: contract.party_email, deleted_at: null },
      });

      const role = await tx.roles.findFirst({ where: { name: roleName } });
      if (!role) throw new Error(`Role "${roleName}" not found in DB.`);

      if (existingUser) {
        await tx.users.update({
          where: { id: existingUser.id },
          data: { role_id: role.id },
        });
        newUser = existingUser;
      } else {
        isNewUser = true;
        const hash = await bcrypt.hash(tempPassword, 10);
        newUser = await tx.users.create({
          data: {
            first_name:    firstName,
            last_name:     lastName,
            email:         contract.party_email,
            password_hash: hash,
            phone_number:  contract.party_phone || null,
            role_id:       role.id,
            is_active:     true,
          },
        });
      }

      let leaseId = null;

      if (contract.type === 'lease') {
        const lease = await tx.leases.create({
          data: {
            property_id:      contract.property_id,
            tenant_id:        newUser.id,
            start_date:       contract.lease_start,
            end_date:         contract.lease_end,
            monthly_rent:     contract.monthly_rent,
            security_deposit: contract.security_deposit,
            status:           'Active',
          },
        });
        leaseId = lease.id;
        await generatePayments(tx, lease.id, newUser.id, contract.monthly_rent, contract.lease_start, contract.lease_end, contract.payment_frequency);
        await tx.properties.update({ where: { id: contract.property_id }, data: { status: 'Leased', updated_at: new Date() } });
      } else {
        await tx.properties.update({
          where: { id: contract.property_id },
          data: { status: 'Sold', owner_id: newUser.id, updated_at: new Date() },
        });
      }

      await tx.property_contracts.update({
        where: { id: contract.id },
        data: {
          status:          'approved',
          admin_notes:     admin_notes || null,
          created_user_id: newUser.id,
          lease_id:        leaseId,
          updated_at:      new Date(),
        },
      });
    });

    await sendContractEmail({
      contract,
      property,
      owner,
      newUser,
      tempPassword,
      isNewUser,
    }).catch(err => console.error('[contract email]', err.message));

    return NextResponse.json({ message: 'Contract approved successfully.', userId: newUser.id }, { status: 200 });
  } catch (error) {
    console.error('[property-contracts/approve]', error);
    return NextResponse.json({ error: error.message || 'Internal Server Error.' }, { status: 500 });
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const { admin_notes } = await request.json();

    const contract = await prisma.property_contracts.findUnique({
      where: { id: parseInt(id) },
      select: { id: true, type: true, property_id: true, status: true },
    });

    if (!contract) return NextResponse.json({ error: 'Contract not found.' }, { status: 404 });
    if (contract.status !== 'pending') return NextResponse.json({ error: 'Contract is not pending.' }, { status: 409 });

    await prisma.$transaction(async (tx) => {
      await tx.property_contracts.update({
        where: { id: parseInt(id) },
        data: { status: 'rejected', admin_notes: admin_notes || null, updated_at: new Date() },
      });

      // Sale contracts set the property to 'Sold' on submission — revert on rejection
      if (contract.type === 'sale') {
        await tx.properties.update({
          where: { id: contract.property_id },
          data: { status: 'Available', buyer_id: null, updated_at: new Date() },
        });
      }
    });

    return NextResponse.json({ message: 'Contract rejected.' }, { status: 200 });
  } catch (error) {
    console.error('[property-contracts/reject]', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
