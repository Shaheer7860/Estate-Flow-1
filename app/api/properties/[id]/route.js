import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';
import { writeAuditLog, getIp } from '@/lib/audit';
import { writeFile, mkdir } from 'fs/promises';
import path from 'path';

export async function GET(request, { params }) {
  try {
    const { id } = await params;

    const property = await prisma.properties.findUnique({
      where: {
        id: parseInt(id),
        deleted_at: null,
      },
      include: {
        property_types: true,
        property_images: true,
        users_properties_owner_idTousers: {
          select: {
            first_name: true,
            last_name: true,
            email: true,
            phone_number: true,
          }
        },
        property_amenities: {
          include: {
            amenities: true
          }
        }
      },
    });

    if (!property) {
      return NextResponse.json(
        { error: 'Property not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(property, { status: 200 });

  } catch (error) {
    console.error(`Failed to fetch property details:`, error);
    return NextResponse.json(
      { error: 'Internal Server Error while fetching property details.' },
      { status: 500 }
    );
  }
}

export async function PATCH(request, { params }) {
  try {
    const { id } = await params;
    const propertyId = parseInt(id);
    const contentType = request.headers.get('content-type') || '';

    let title, description, street_address, city, state, zip_code,
        base_price, status, listing_type, property_type_id, manager_id,
        latitude, longitude, image_urls, amenity_ids, keep_image_ids, newImageUrls = [];

    if (contentType.includes('multipart/form-data')) {
      const formData = await request.formData();
      title            = formData.get('title')            || undefined;
      description      = formData.get('description')      || undefined;
      street_address   = formData.get('street_address')   || undefined;
      city             = formData.get('city')             || undefined;
      state            = formData.get('state')            || undefined;
      zip_code         = formData.get('zip_code')         || undefined;
      base_price       = formData.get('base_price')       || undefined;
      status           = formData.get('status')           || undefined;
      listing_type     = formData.get('listing_type')     || undefined;
      property_type_id = formData.get('property_type_id') || undefined;
      manager_id       = formData.get('manager_id')       || undefined;
      latitude         = formData.get('latitude')         || undefined;
      longitude        = formData.get('longitude')        || undefined;

      const keepRaw = formData.get('keep_image_ids');
      keep_image_ids = keepRaw ? JSON.parse(keepRaw) : null;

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
            newImageUrls.push(`/uploads/${filename}`);
          }
        }
      }
    } else {
      const body = await request.json();
      title            = body.title;
      description      = body.description;
      street_address   = body.street_address;
      city             = body.city;
      state            = body.state;
      zip_code         = body.zip_code;
      base_price       = body.base_price;
      status           = body.status;
      listing_type     = body.listing_type;
      property_type_id = body.property_type_id;
      manager_id       = body.manager_id;
      latitude         = body.latitude;
      longitude        = body.longitude;
      image_urls       = body.image_urls;
      amenity_ids      = body.amenity_ids;
    }

    const data = { updated_at: new Date() };
    if (title !== undefined) data.title = title;
    if (description !== undefined) data.description = description;
    if (street_address !== undefined) data.street_address = street_address;
    if (city !== undefined) data.city = city;
    if (state !== undefined) data.state = state;
    if (zip_code !== undefined) data.zip_code = zip_code;
    if (base_price !== undefined) data.base_price = parseFloat(base_price);
    if (status !== undefined) data.status = status;
    if (listing_type !== undefined) data.listing_type = listing_type;
    if (property_type_id !== undefined) data.property_type_id = parseInt(property_type_id);
    if (manager_id !== undefined) data.manager_id = manager_id ? parseInt(manager_id) : null;
    if (latitude  !== undefined) data.latitude  = latitude  ? parseFloat(latitude)  : null;
    if (longitude !== undefined) data.longitude = longitude ? parseFloat(longitude) : null;

    if (amenity_ids !== undefined) {
      await prisma.property_amenities.deleteMany({ where: { property_id: propertyId } });
      data.property_amenities = { create: amenity_ids.map((aid) => ({ amenity_id: parseInt(aid) })) };
    }

    if (contentType.includes('multipart/form-data')) {
      if (keep_image_ids !== null) {
        await prisma.property_images.deleteMany({
          where: { property_id: propertyId, id: { notIn: keep_image_ids } },
        });
      }
      if (newImageUrls.length > 0) {
        const remaining = await prisma.property_images.count({ where: { property_id: propertyId } });
        await prisma.property_images.createMany({
          data: newImageUrls.map((url, i) => ({
            property_id: propertyId,
            image_url: url,
            is_primary: remaining === 0 && i === 0,
          })),
        });
        if (keep_image_ids !== null && keep_image_ids.length === 0) {
          const first = await prisma.property_images.findFirst({ where: { property_id: propertyId } });
          if (first) await prisma.property_images.update({ where: { id: first.id }, data: { is_primary: true } });
        }
      }
    } else if (image_urls !== undefined) {
      await prisma.property_images.deleteMany({ where: { property_id: propertyId } });
      data.property_images = { create: image_urls.map((url, i) => ({ image_url: url, is_primary: i === 0 })) };
    }

    const existing = await prisma.properties.findUnique({ where: { id: propertyId }, select: { status: true, title: true } });

    const property = await prisma.properties.update({
      where: { id: propertyId },
      data,
      include: {
        property_types: true,
        property_images: true,
        property_amenities: { include: { amenities: true } },
      },
    });

    const action = status === 'Available' ? 'PROPERTY_APPROVED'
      : status === 'Rejected'  ? 'PROPERTY_REJECTED'
      : 'PROPERTY_UPDATED';

    await writeAuditLog({
      action,
      entityType: 'properties',
      entityId: propertyId,
      oldValues: existing ? { status: existing.status } : null,
      newValues: { status: property.status, title: property.title },
      ipAddress: getIp(request),
    });

    return NextResponse.json(property, { status: 200 });
  } catch (error) {
    console.error('Failed to update property:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}

export async function DELETE(request, { params }) {
  try {
    const { id } = await params;
    const propertyId = parseInt(id);

    const property = await prisma.properties.findUnique({
      where: { id: propertyId },
      select: { id: true, title: true },
    });
    if (!property) {
      return NextResponse.json({ error: 'Property not found.' }, { status: 404 });
    }

    // 1. Block deletion if an active lease exists
    const activeLease = await prisma.leases.findFirst({
      where:  { property_id: propertyId, status: 'Active' },
      select: { id: true, end_date: true },
    });
    if (activeLease) {
      const endDate = new Date(activeLease.end_date).toLocaleDateString('en-PK', {
        day: 'numeric', month: 'long', year: 'numeric',
      });
      return NextResponse.json({
        error: `This property has an active lease ending on ${endDate}. The contract must expire or be mutually terminated before the property can be removed.`,
      }, { status: 400 });
    }

    // 2. Soft-delete — preserves all historical records
    await prisma.properties.update({
      where: { id: propertyId },
      data:  { deleted_at: new Date() },
    });

    await writeAuditLog({
      action:     'PROPERTY_DELETED',
      entityType: 'properties',
      entityId:   propertyId,
      newValues:  { title: property.title },
      ipAddress:  getIp(request),
    });

    return NextResponse.json({ message: 'Property deleted.' }, { status: 200 });
  } catch (error) {
    console.error('Failed to delete property:', error);
    return NextResponse.json({ error: 'Internal Server Error.' }, { status: 500 });
  }
}
