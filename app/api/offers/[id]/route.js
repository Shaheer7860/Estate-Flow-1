import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { sendSalePaymentRequestEmail } from '@/lib/email';

const DASHBOARD = { Tenant: '/tenant', Owner: '/owner/dashboard' };

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const body = await request.json();
    const { status, owner_id } = body;

    const validStatuses = ['Accepted', 'Rejected', 'Withdrawn', 'Pending'];
    if (!validStatuses.includes(status)) {
      return NextResponse.json({ error: 'Invalid status value.' }, { status: 400 });
    }

    // If owner_id provided, verify the offer belongs to their property
    if (owner_id) {
      const existing = await prisma.property_offers.findUnique({
        where: { id: parseInt(id) },
        include: { properties: { select: { owner_id: true } } },
      });
      if (!existing) {
        return NextResponse.json({ error: 'Offer not found.' }, { status: 404 });
      }
      if (existing.properties?.owner_id !== parseInt(owner_id)) {
        return NextResponse.json({ error: 'Forbidden: this offer is not for your property.' }, { status: 403 });
      }
    }

    const offer = await prisma.property_offers.update({
      where: { id: parseInt(id) },
      data:  { status, updated_at: new Date() },
      include: {
        properties: { select: { id: true, title: true, listing_type: true, base_price: true } },
        users:      { select: { id: true, role_id: true } },
      },
    });

    let buyer_dashboard = null;

    if (status === 'Accepted') {
      // Reject all other pending offers on this property
      await prisma.property_offers.updateMany({
        where: { property_id: offer.property_id, id: { not: parseInt(id) }, status: 'Pending' },
        data:  { status: 'Rejected', updated_at: new Date() },
      });

      const buyerId     = offer.buyer_id;
      const listingType = offer.properties?.listing_type;
      const basePrice   = Number(offer.properties?.base_price ?? 0);

      if (buyerId) {
        const isRental = listingType === 'For_Rent' || listingType === 'For_Both';

        if (isRental) {
          // Rental path: upgrade buyer to Tenant + create lease immediately
          const tenantRole = await prisma.roles.findFirst({ where: { name: 'Tenant' } });
          if (!tenantRole) throw new Error('Tenant role not found in DB.');
          await prisma.properties.update({ where: { id: offer.property_id }, data: { status: 'Sold' } });
          await prisma.users.update({ where: { id: buyerId }, data: { role_id: tenantRole.id } });
          const today   = new Date();
          const endDate = new Date(today);
          endDate.setFullYear(endDate.getFullYear() + 1);
          await prisma.leases.create({
            data: {
              property_id:      offer.property_id,
              tenant_id:        buyerId,
              start_date:       today,
              end_date:         endDate,
              monthly_rent:     basePrice || offer.offer_amount,
              security_deposit: (basePrice || Number(offer.offer_amount)) * 2,
              status:           'Active',
            },
          });
          buyer_dashboard = DASHBOARD.Tenant;
        } else {
          // Sale path: mark Sold; if buyer has a portal account create a sale_payment
          await prisma.properties.update({ where: { id: offer.property_id }, data: { status: 'Sold' } });
          if (buyerId) {
            const property = await prisma.properties.findUnique({
              where:  { id: offer.property_id },
              select: { owner_id: true, title: true, city: true, state: true },
            });
            const sp = await prisma.sale_payments.create({
              data: {
                property_id:  offer.property_id,
                offer_id:     parseInt(id),
                buyer_id:     buyerId,
                seller_id:    property.owner_id,
                amount:       Number(offer.offer_amount),
                payment_type: 'Card',
                status:       'Pending_Buyer_Payment',
              },
              include: {
                buyer:  { select: { first_name: true, last_name: true, email: true } },
                seller: { select: { first_name: true, last_name: true, email: true } },
              },
            });
            sendSalePaymentRequestEmail({
              buyer: sp.buyer, seller: sp.seller, property, salePayment: sp,
            }).catch(console.error);
          }
          buyer_dashboard = DASHBOARD.Owner;
        }
      }
    }

    return NextResponse.json({ ...offer, buyer_dashboard }, { status: 200 });
  } catch (error) {
    console.error('[offers/id PATCH]', error);
    return NextResponse.json({ error: 'Internal server error.' }, { status: 500 });
  }
}
