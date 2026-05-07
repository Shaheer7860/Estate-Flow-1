import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import bcrypt from 'bcryptjs';
import { sendBuyerWelcomeAndPaymentEmail } from '@/lib/email';

function generateTempPassword() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
  let p = 'Flow@';
  for (let i = 0; i < 6; i++) p += chars[Math.floor(Math.random() * chars.length)];
  return p;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const propertyId = searchParams.get('property_id');
    const status     = searchParams.get('status');

    const where = {};
    if (propertyId) where.property_id = parseInt(propertyId);
    if (status)     where.status = status;

    const contracts = await prisma.property_contracts.findMany({
      where,
      orderBy: { created_at: 'desc' },
      include: {
        properties: {
          select: {
            id: true, title: true, city: true, street_address: true,
            status: true, listing_type: true, base_price: true,
            users_properties_owner_idTousers: {
              select: { id: true, first_name: true, last_name: true, email: true },
            },
          },
        },
      },
    });

    return NextResponse.json(contracts, { status: 200 });
  } catch (error) {
    console.error('[property-contracts GET]', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const {
      property_id, type,
      party_name, party_email, party_phone,
      agreed_price,
      monthly_rent, security_deposit,
      lease_start, lease_end, payment_frequency,
      owner_notes,
    } = body;

    if (!property_id || !type || !party_name || !party_email) {
      return NextResponse.json({ error: 'property_id, type, party_name and party_email are required.' }, { status: 400 });
    }

    const existing = await prisma.property_contracts.findFirst({
      where: { property_id: parseInt(property_id), status: 'pending' },
    });
    if (existing) {
      return NextResponse.json({ error: 'A pending contract already exists for this property.' }, { status: 409 });
    }

    let buyerUser    = null;
    let tempPassword = null;
    let isNewUser    = false;

    // For sale contracts: find-or-create buyer Owner account + create sale_payment
    if (type === 'sale') {
      const nameParts = party_name.trim().split(/\s+/);
      const firstName = nameParts[0] || party_name;
      const lastName  = nameParts.slice(1).join(' ') || '-';

      const existingUser = await prisma.users.findFirst({
        where: { email: party_email, deleted_at: null },
      });

      const ownerRole = await prisma.roles.findFirst({ where: { name: 'Owner' } });
      if (!ownerRole) throw new Error('Owner role not found in DB.');

      if (existingUser) {
        buyerUser = existingUser;
        // Ensure they have Owner role
        if (existingUser.role_id !== ownerRole.id) {
          await prisma.users.update({ where: { id: existingUser.id }, data: { role_id: ownerRole.id } });
        }
      } else {
        tempPassword = generateTempPassword();
        const hash   = await bcrypt.hash(tempPassword, 10);
        buyerUser    = await prisma.users.create({
          data: {
            first_name:    firstName,
            last_name:     lastName,
            email:         party_email,
            password_hash: hash,
            phone_number:  party_phone || null,
            role_id:       ownerRole.id,
            is_active:     true,
          },
        });
        isNewUser = true;
      }

      // Mark property Sold + set buyer_id (ownership transfer happens at contract approval)
      const property = await prisma.properties.findUnique({
        where:  { id: parseInt(property_id) },
        select: { owner_id: true, title: true, city: true, state: true },
      });

      await prisma.properties.update({
        where: { id: parseInt(property_id) },
        data:  { status: 'Sold', buyer_id: buyerUser.id },
      });

      // Only create sale_payment if one doesn't already exist for this property
      const existingPayment = await prisma.sale_payments.findFirst({
        where: { property_id: parseInt(property_id) },
      });

      if (!existingPayment) {
        const seller = await prisma.users.findUnique({
          where:  { id: property.owner_id },
          select: { first_name: true, last_name: true, email: true },
        });

        const sp = await prisma.sale_payments.create({
          data: {
            property_id:  parseInt(property_id),
            buyer_id:     buyerUser.id,
            seller_id:    property.owner_id,
            amount:       parseFloat(agreed_price),
            payment_type: 'Card',
            status:       'Pending_Buyer_Payment',
          },
        });

        sendBuyerWelcomeAndPaymentEmail({
          buyer:       { ...buyerUser, first_name: buyerUser.first_name, email: party_email },
          seller,
          property,
          salePayment: sp,
          tempPassword,
          isNewUser,
        }).catch(err => console.error('[sale welcome email]', err.message));
      }
    }

    const contract = await prisma.property_contracts.create({
      data: {
        property_id:      parseInt(property_id),
        type,
        party_name,
        party_email,
        party_phone:      party_phone || null,
        agreed_price:     agreed_price     ? parseFloat(agreed_price)     : null,
        monthly_rent:     monthly_rent     ? parseFloat(monthly_rent)     : null,
        security_deposit: security_deposit ? parseFloat(security_deposit) : null,
        lease_start:      lease_start  ? new Date(lease_start)  : null,
        lease_end:        lease_end    ? new Date(lease_end)    : null,
        payment_frequency: payment_frequency || 'Monthly',
        owner_notes:      owner_notes || null,
        ...(buyerUser ? { created_user_id: buyerUser.id } : {}),
      },
    });

    return NextResponse.json(contract, { status: 201 });
  } catch (error) {
    console.error('[property-contracts POST]', error);
    return NextResponse.json({ error: error?.message || 'Internal Server Error.' }, { status: 500 });
  }
}
