import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

/**
 * Parse a natural-language property search string into structured filters.
 * Examples:
 *   "furnished 3 bedrooms under 50000"
 *   "2 bed 1 bath in Lahore max 30000"
 *   "unfurnished house above 20000 with parking"
 */
function parseNlp(text) {
  const t = text.toLowerCase();
  const filters = {};

  // Bedrooms: "3 bed", "3 bedrooms", "3br"
  const bedMatch = t.match(/(\d+)\s*(?:bed(?:room)?s?|br)/);
  if (bedMatch) filters.bedrooms = parseInt(bedMatch[1]);

  // Bathrooms: "2 bath", "2 bathrooms"
  const bathMatch = t.match(/(\d+)\s*(?:bath(?:room)?s?)/);
  if (bathMatch) filters.bathrooms = parseInt(bathMatch[1]);

  // Furnished / unfurnished
  if (/\bunfurnish/i.test(t)) filters.is_furnished = false;
  else if (/\bfurnish/i.test(t)) filters.is_furnished = true;

  // Price — "under 50000", "below 50000", "max 50000", "less than 50000"
  const maxPriceMatch = t.match(/(?:under|below|max|less\s*than|up\s*to|budget)\s*(?:pkr\s*)?(\d[\d,]*)/);
  if (maxPriceMatch) filters.max_price = parseFloat(maxPriceMatch[1].replace(/,/g, ''));

  // Price — "above 20000", "min 20000", "starting 20000", "from 20000"
  const minPriceMatch = t.match(/(?:above|over|min|from|starting|at\s*least)\s*(?:pkr\s*)?(\d[\d,]*)/);
  if (minPriceMatch) filters.min_price = parseFloat(minPriceMatch[1].replace(/,/g, ''));

  // Area — "1000 sqft", "1000 sq ft", "1000 square feet"
  const areaMatch = t.match(/(\d[\d,]*)\s*(?:sq\.?\s*(?:ft|feet)?|square\s*f(?:oo|ee)?t)/);
  if (areaMatch) filters.min_area = parseFloat(areaMatch[1].replace(/,/g, ''));

  // Parking
  if (/\bparking\b/.test(t)) filters.has_parking = true;

  // City — extract after "in <City>"
  const cityMatch = t.match(/\bin\s+([a-z][a-z\s]{1,30})(?:\s+(?:under|above|max|min|with|near|$))/i);
  if (cityMatch) filters.city = cityMatch[1].trim();

  // Property type keywords
  const typeKeywords = {
    house: 'House', apartment: 'Apartment', flat: 'Apartment',
    villa: 'Villa', condo: 'Condo', office: 'Office',
    shop: 'Shop', plot: 'Plot', land: 'Land',
    studio: 'Studio', penthouse: 'Penthouse', room: 'Room',
    commercial: 'Commercial', residential: 'Residential',
  };
  for (const [kw, name] of Object.entries(typeKeywords)) {
    if (t.includes(kw)) { filters.property_type = name; break; }
  }

  return filters;
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get('q') || '';

    if (!q.trim()) {
      return NextResponse.json({ error: 'q parameter is required.', example: '/api/public/search/nlp?q=furnished+3+bed+under+50000' }, { status: 400 });
    }

    const filters = parseNlp(q);

    // Build Prisma where clause
    const where = { status: 'Available', deleted_at: null };
    if (filters.bedrooms)     where.bedrooms     = { gte: filters.bedrooms };
    if (filters.bathrooms)    where.bathrooms     = { gte: filters.bathrooms };
    if (filters.is_furnished !== undefined) where.is_furnished = filters.is_furnished;
    if (filters.has_parking)  where.parking_spaces = { gte: 1 };
    if (filters.city)         where.city           = { contains: filters.city };
    if (filters.min_area)     where.area_sqft      = { gte: filters.min_area };

    if (filters.min_price || filters.max_price) {
      where.base_price = {};
      if (filters.min_price) where.base_price.gte = filters.min_price;
      if (filters.max_price) where.base_price.lte = filters.max_price;
    }

    if (filters.property_type) {
      const ptype = await prisma.property_types.findFirst({ where: { name: { contains: filters.property_type } } });
      if (ptype) where.property_type_id = ptype.id;
    }

    const properties = await prisma.properties.findMany({
      where,
      take: 20,
      orderBy: { created_at: 'desc' },
      include: {
        property_types: true,
        property_images: { where: { is_primary: true } },
      },
    });

    return NextResponse.json({
      query: q,
      parsed_filters: filters,
      count: properties.length,
      results: properties,
    });
  } catch (error) {
    console.error('NLP search error:', error);
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 });
  }
}
