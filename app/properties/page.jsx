import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCard from '@/components/PropertyCard';
import { Search, SlidersHorizontal, X, MapPin } from 'lucide-react';
import Link from 'next/link';
import prisma from '@/lib/prisma';

async function getPropertyTypes() {
  try {
    return await prisma.property_types.findMany({ orderBy: { name: 'asc' } });
  } catch { return []; }
}

async function getProperties({ page = 1, city, state, zip_code, min_price, max_price, type_id, sort, bedrooms, furnished, min_area, max_area, listing_type }) {
  try {
    const limit = 12;
    const offset = (page - 1) * limit;

    const where = { status: 'Available', deleted_at: null };
    if (listing_type) where.listing_type = listing_type;
    if (city) where.city = { contains: city };
    if (state) where.state = { contains: state };
    if (zip_code) where.zip_code = { contains: zip_code };
    if (type_id) where.property_type_id = parseInt(type_id);
    if (min_price || max_price) {
      where.base_price = {};
      if (min_price) where.base_price.gte = parseFloat(min_price);
      if (max_price) where.base_price.lte = parseFloat(max_price);
    }
    if (bedrooms) where.bedrooms = { gte: parseInt(bedrooms) };
    if (furnished === 'yes') where.is_furnished = true;
    if (furnished === 'no') where.is_furnished = false;
    if (min_area || max_area) {
      where.area_sqft = {};
      if (min_area) where.area_sqft.gte = parseFloat(min_area);
      if (max_area) where.area_sqft.lte = parseFloat(max_area);
    }

    const orderBy = sort === 'price_asc' ? { base_price: 'asc' }
      : sort === 'price_desc' ? { base_price: 'desc' }
      : { created_at: 'desc' };

    const [properties, totalRecords] = await Promise.all([
      prisma.properties.findMany({
        where, skip: offset, take: limit, orderBy,
        include: {
          property_types: true,
          property_images: { where: { is_primary: true } },
        },
      }),
      prisma.properties.count({ where }),
    ]);

    return { data: JSON.parse(JSON.stringify(properties)), pagination: { totalRecords, totalPages: Math.ceil(totalRecords / limit), currentPage: page } };
  } catch (error) {
    console.error('Error fetching properties:', error);
    return { data: [], pagination: { totalPages: 0, currentPage: 1, totalRecords: 0 } };
  }
}

function buildUrl(base, overrides, current) {
  const params = new URLSearchParams();
  const merged = { ...current, ...overrides };
  for (const [k, v] of Object.entries(merged)) {
    if (v) params.set(k, v);
  }
  return `${base}?${params.toString()}`;
}

export default async function PropertiesPage({ searchParams }) {
  const sp = await searchParams;
  const currentPage = parseInt(sp.page) || 1;
  const filters = {
    city:         sp.city         || '',
    state:        sp.state        || '',
    zip_code:     sp.zip_code     || '',
    min_price:    sp.min_price    || '',
    max_price:    sp.max_price    || '',
    type_id:      sp.type_id      || '',
    sort:         sp.sort         || '',
    bedrooms:     sp.bedrooms     || '',
    furnished:    sp.furnished    || '',
    min_area:     sp.min_area     || '',
    max_area:     sp.max_area     || '',
    listing_type: sp.listing_type || '',
  };

  const [{ data: properties, pagination }, propertyTypes] = await Promise.all([
    getProperties({ page: currentPage, ...filters }),
    getPropertyTypes(),
  ]);

  const hasFilters = Object.values(filters).some(v => v !== '');

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 dark:bg-gray-950 min-h-screen">
        {/* Filter Bar */}
        <div className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 sticky top-[64px] z-40 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <form method="GET" action="/properties" className="space-y-3">
              <div className="flex flex-col md:flex-row gap-3 items-start md:items-center">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white shrink-0 flex items-center gap-2">
                  <SlidersHorizontal className="h-5 w-5 text-blue-600" />
                  Property Search
                </h1>
                <div className="flex flex-wrap gap-2 flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <input name="city" defaultValue={filters.city} placeholder="City" className="pl-9 pr-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 w-36" />
                  </div>
                  <input name="state" defaultValue={filters.state} placeholder="State" className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 w-24" />
                  <input name="zip_code" defaultValue={filters.zip_code} placeholder="ZIP Code" className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 w-28" />
                  <div className="flex items-center gap-1">
                    <span className="text-gray-400 text-sm">PKR</span>
                    <input name="min_price" type="number" defaultValue={filters.min_price} placeholder="Min Price" className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 w-28" />
                    <span className="text-gray-400 text-sm">–</span>
                    <input name="max_price" type="number" defaultValue={filters.max_price} placeholder="Max Price" className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 w-28" />
                  </div>
                  <select name="type_id" defaultValue={filters.type_id} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 bg-white">
                    <option value="">All Types</option>
                    {propertyTypes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                  </select>
                  <select name="bedrooms" defaultValue={filters.bedrooms} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 bg-white">
                    <option value="">Any Beds</option>
                    <option value="1">1+ Bed</option>
                    <option value="2">2+ Beds</option>
                    <option value="3">3+ Beds</option>
                    <option value="4">4+ Beds</option>
                  </select>
                  <select name="furnished" defaultValue={filters.furnished} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 bg-white">
                    <option value="">Furnished?</option>
                    <option value="yes">Furnished</option>
                    <option value="no">Unfurnished</option>
                  </select>
                  <select name="sort" defaultValue={filters.sort} className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none dark:bg-gray-800 dark:text-white dark:placeholder-gray-500 bg-white">
                    <option value="">Newest First</option>
                    <option value="price_asc">Price: Low to High</option>
                    <option value="price_desc">Price: High to Low</option>
                  </select>
                  <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5">
                    <Search className="h-4 w-4" /> Search
                  </button>
                  {hasFilters && (
                    <Link href="/properties" className="px-3 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5">
                      <X className="h-4 w-4" /> Clear
                    </Link>
                  )}
                </div>
              </div>
            </form>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="mb-5 flex flex-wrap gap-2">
            {[['', 'All Listings'], ['For_Sale', 'For Sale'], ['For_Rent', 'For Rent'], ['For_Both', 'Buy or Rent']].map(([val, label]) => (
              <Link key={val} href={buildUrl('/properties', { listing_type: val, page: 1 }, filters)}
                className={`px-4 py-1.5 rounded-full border text-sm font-medium transition-colors ${
                  filters.listing_type === val
                    ? 'bg-blue-600 border-blue-600 text-white'
                    : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-600 dark:text-gray-300 hover:border-blue-400 hover:text-blue-600'
                }`}>
                {label}
              </Link>
            ))}
          </div>

          <div className="mb-4 flex justify-between items-center">
            <p className="text-gray-600 dark:text-gray-400">
              Showing <span className="font-semibold text-gray-900 dark:text-white">{properties?.length || 0}</span>
              {pagination.totalRecords > (properties?.length || 0) && (
                <> of <span className="font-semibold text-gray-900 dark:text-white">{pagination.totalRecords}</span></>
              )} properties
            </p>
            <Link href="/properties/map"
              className="flex items-center gap-1.5 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors">
              <MapPin className="h-4 w-4" /> Map View
            </Link>
          </div>

          {properties && properties.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {properties.map((property) => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>

              {pagination && pagination.totalPages > 1 && (
                <div className="mt-12 flex justify-center">
                  <nav className="flex items-center gap-2">
                    <Link
                      href={buildUrl('/properties', { page: Math.max(1, currentPage - 1) }, filters)}
                      className={`px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium transition-colors ${currentPage === 1 ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 pointer-events-none' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                    >
                      Previous
                    </Link>
                    <div className="flex gap-1">
                      {Array.from({ length: Math.min(5, pagination.totalPages) }).map((_, i) => {
                        let pageNum = i + 1;
                        if (pagination.totalPages > 5) {
                          if (currentPage > 3) pageNum = currentPage - 2 + i;
                          if (currentPage > pagination.totalPages - 2) pageNum = pagination.totalPages - 4 + i;
                        }
                        return (
                          <Link key={pageNum} href={buildUrl('/properties', { page: pageNum }, filters)}
                            className={`w-10 h-10 flex items-center justify-center rounded-lg border text-sm font-medium transition-colors ${currentPage === pageNum ? 'bg-blue-600 text-white border-blue-600' : 'bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                          >
                            {pageNum}
                          </Link>
                        );
                      })}
                    </div>
                    <Link
                      href={buildUrl('/properties', { page: Math.min(pagination.totalPages, currentPage + 1) }, filters)}
                      className={`px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 text-sm font-medium transition-colors ${currentPage === pagination.totalPages ? 'bg-gray-100 dark:bg-gray-800 text-gray-400 pointer-events-none' : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'}`}
                    >
                      Next
                    </Link>
                  </nav>
                </div>
              )}
            </>
          ) : (
            <div className="text-center py-20 bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-700">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
                <Search className="h-8 w-8 text-gray-400" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">No properties found</h3>
              <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">We couldn't find any properties matching your search criteria. Try adjusting your filters.</p>
              {hasFilters && (
                <Link href="/properties" className="mt-6 inline-block px-6 py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                  Clear Filters
                </Link>
              )}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
