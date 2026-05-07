import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const page       = parseInt(searchParams.get('page'))  || 1;
    const limit      = parseInt(searchParams.get('limit')) || 9;
    const offset     = (page - 1) * limit;
    const ownerId    = searchParams.get('owner_id');
    const buyerId    = searchParams.get('buyer_id');
    const allStatuses = searchParams.get('all_statuses') === '1';
    const statusFilter = searchParams.get('status');
    const listingType  = searchParams.get('listing_type');
    const showHistory  = searchParams.get('history') === '1';

    // history=1 → soft-deleted records only (owner archive view)
    const where = showHistory
      ? { deleted_at: { not: null } }
      : { deleted_at: null };

    if (listingType) where.listing_type = listingType;

    if (buyerId) {
      where.buyer_id = parseInt(buyerId);
    } else if (ownerId) {
      where.owner_id = parseInt(ownerId);
      // Owner can see all their own properties regardless of status
    } else if (allStatuses || statusFilter) {
      if (statusFilter) where.status = statusFilter;
      // else no status filter — admin sees everything
    } else if (!showHistory) {
      // Public default: only show approved listings
      where.status = 'Available';
    }

    const [properties, totalRecords] = await Promise.all([
      prisma.properties.findMany({
        where,
        skip: offset,
        take: limit,
        orderBy: { created_at: 'desc' },
        include: {
          property_types: true,
          property_images: { where: { is_primary: true } },
          users_properties_owner_idTousers: { select: { first_name: true, last_name: true, email: true } },
        },
      }),
      prisma.properties.count({ where }),
    ]);

    return NextResponse.json({
      data: properties,
      pagination: {
        totalRecords,
        totalPages: Math.ceil(totalRecords / limit),
        currentPage: page,
        pageSize: limit,
      },
    }, { status: 200 });

  } catch (error) {
    console.error('Failed to fetch properties:', error);
    return NextResponse.json({ error: 'Internal Server Error while fetching properties.' }, { status: 500 });
  }
}

export async function DELETE(request) {
  const secret = request.headers.get('x-admin-secret');
  if (!secret || secret !== process.env.ADMIN_SECRET) {
    return NextResponse.json({ error: 'Forbidden.' }, { status: 403 });
  }

  try {
    await prisma.$transaction(async (tx) => {
      const allProperties = await tx.properties.findMany({ select: { id: true } });
      const allPropertyIds = allProperties.map(p => p.id);

      if (allPropertyIds.length === 0) return;

      const leases = await tx.leases.findMany({
        where:  { property_id: { in: allPropertyIds } },
        select: { id: true },
      });
      const leaseIds = leases.map(l => l.id);

      if (leaseIds.length > 0) {
        const payments = await tx.payments.findMany({
          where:  { lease_id: { in: leaseIds } },
          select: { id: true },
        });
        const paymentIds = payments.map(p => p.id);
        if (paymentIds.length > 0) {
          await tx.transactions.deleteMany({ where: { payment_id: { in: paymentIds } } });
          await tx.payments.deleteMany({ where: { id: { in: paymentIds } } });
        }
        await tx.leases.deleteMany({ where: { id: { in: leaseIds } } });
      }

      await tx.properties.deleteMany({});
    });

    return NextResponse.json({ message: 'All properties deleted.' }, { status: 200 });
  } catch (error) {
    console.error('Failed to delete all properties:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function POST(request) {
  try {
    const contentType = request.headers.get('content-type') || '';

    let owner_id, property_type_id, title, description, street_address,
        city, state, zip_code, base_price, status, amenity_ids,
        bedrooms, bathrooms, area_sqft, is_furnished, parking_spaces, listing_type,
        latitude, longitude;
    let imageUrls = [];

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();

      owner_id         = formData.get('owner_id');
      property_type_id = formData.get('property_type_id');
      title            = formData.get('title');
      description      = formData.get('description');
      street_address   = formData.get('street_address');
      city             = formData.get('city');
      state            = formData.get('state');
      zip_code         = formData.get('zip_code');
      base_price       = formData.get('base_price');
      status           = formData.get('status');
      bedrooms         = formData.get('bedrooms');
      bathrooms        = formData.get('bathrooms');
      area_sqft        = formData.get('area_sqft');
      is_furnished     = formData.get('is_furnished');
      parking_spaces   = formData.get('parking_spaces');
      listing_type     = formData.get('listing_type');
      latitude         = formData.get('latitude');
      longitude        = formData.get('longitude');

      const images = formData.getAll('images');
      if (images && images.length > 0) {
        const uploadsDir = path.join(process.cwd(), 'public', 'uploads');
        await mkdir(uploadsDir, { recursive: true });
        for (const image of images) {
          if (image instanceof File && image.size > 0) {
            const ext = image.name.split('.').pop().toLowerCase();
            const filename = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
            const buffer = Buffer.from(await image.arrayBuffer());
            await writeFile(path.join(uploadsDir, filename), buffer);
            imageUrls.push(`/uploads/${filename}`);
          }
        }
      }
    } else {
      const body = await request.json();
      owner_id         = body.owner_id;
      property_type_id = body.property_type_id;
      title            = body.title;
      description      = body.description;
      street_address   = body.street_address;
      city             = body.city;
      state            = body.state;
      zip_code         = body.zip_code;
      base_price       = body.base_price;
      status           = body.status;
      amenity_ids      = body.amenity_ids;
      bedrooms         = body.bedrooms;
      bathrooms        = body.bathrooms;
      area_sqft        = body.area_sqft;
      is_furnished     = body.is_furnished;
      parking_spaces   = body.parking_spaces;
      listing_type     = body.listing_type;
      latitude         = body.latitude;
      longitude        = body.longitude;
      if (body.image_urls?.length) imageUrls = body.image_urls;
    }

    if (!owner_id || !property_type_id || !title || !street_address || !city || !base_price) {
      return NextResponse.json({ error: 'Missing required fields.' }, { status: 400 });
    }

    const property = await prisma.properties.create({
      data: {
        owner_id:         parseInt(owner_id),
        property_type_id: parseInt(property_type_id),
        title,
        description:      description   || null,
        street_address,
        city,
        state:            state         || null,
        zip_code:         zip_code      || null,
        base_price:       parseFloat(base_price),
        bedrooms:         bedrooms      ? parseInt(bedrooms)        : null,
        bathrooms:        bathrooms     ? parseInt(bathrooms)       : null,
        area_sqft:        area_sqft     ? parseFloat(area_sqft)     : null,
        is_furnished:     is_furnished != null ? (is_furnished === '1' || is_furnished === true || is_furnished === 'true') : false,
        parking_spaces:   parking_spaces ? parseInt(parking_spaces) : 0,
        status:           status        || 'Pending',
        listing_type:     listing_type  || 'For_Rent',
        latitude:         latitude      ? parseFloat(latitude)       : null,
        longitude:        longitude     ? parseFloat(longitude)      : null,
        property_images: imageUrls.length
          ? { create: imageUrls.map((url, i) => ({ image_url: url, is_primary: i === 0 })) }
          : undefined,
        property_amenities: amenity_ids?.length
          ? { create: amenity_ids.map((id) => ({ amenity_id: parseInt(id) })) }
          : undefined,
      },
      include: {
        property_types: true,
        property_images: true,
        users_properties_owner_idTousers: { select: { first_name: true, last_name: true } },
      },
    });

    return NextResponse.json(property, { status: 201 });
  } catch (error) {
    console.error('Failed to create property:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}