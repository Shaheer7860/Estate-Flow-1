import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import PropertyCTA from '@/components/PropertyCTA';
import PropertyChat from '@/components/PropertyChat';
import PropertyLocationMap from '@/components/PropertyLocationMap';
import { MapPin, Bed, Bath, Square, Calendar, User, Phone, Mail, CheckCircle2, Star, ExternalLink } from 'lucide-react';
import Link from 'next/link';
import prisma from '@/lib/prisma';

// Fetch single property directly via Prisma for Server Components
async function getProperty(id) {
  try {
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
        },
        reviews: {
          include: {
            users: { select: { first_name: true, last_name: true } }
          },
          orderBy: { created_at: 'desc' },
        },
      },
    });
    
    return JSON.parse(JSON.stringify(property));
  } catch (error) {
    console.error('Error fetching property:', error);
    return null;
  }
}

export default async function PropertyDetails({ params }) {
  const { id } = await params;
  const property = await getProperty(id);

  if (!property) {
    return (
      <>
        <Navbar />
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">Property Not Found</h1>
            <p className="text-gray-600 mb-8">The property you are looking for does not exist or has been removed.</p>
            <Link href="/properties" className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
              Back to Properties
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  const primaryImage = property.property_images?.find(img => img.is_primary)?.image_url 
    || property.property_images?.[0]?.image_url 
    || 'https://images.unsplash.com/photo-1560518884-ce5872c3666d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';

  const otherImages = property.property_images?.filter(img => img.image_url !== primaryImage).slice(0, 4) || [];

  const formattedPrice = new Intl.NumberFormat('en-PK', {
    style: 'currency',
    currency: 'PKR',
    maximumFractionDigits: 0
  }).format(property.base_price);

  const formattedDate = new Date(property.created_at).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  const owner = property.users_properties_owner_idTousers;

  return (
    <>
      <Navbar />
      <main className="flex-1 bg-gray-50 pb-16">
        {/* Image Gallery */}
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 h-[400px] md:h-[500px]">
            <div className="md:col-span-3 rounded-xl overflow-hidden relative group cursor-pointer">
              <img 
                src={primaryImage} 
                alt={property.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <span className={`text-sm font-semibold px-3 py-1.5 rounded-md ${
                  property.listing_type === 'For_Sale' ? 'bg-blue-600 text-white' :
                  property.listing_type === 'For_Both' ? 'bg-purple-600 text-white' :
                  'bg-emerald-600 text-white'
                }`}>
                  {property.listing_type === 'For_Sale' ? 'For Sale' : property.listing_type === 'For_Both' ? 'Buy or Rent' : 'For Rent'}
                </span>
                <span className="bg-white/90 text-gray-800 text-sm font-semibold px-3 py-1.5 rounded-md capitalize shadow-sm">
                  {property.property_types?.name || 'Property'}
                </span>
              </div>
            </div>
            
            <div className="hidden md:flex flex-col gap-4">
              {otherImages.map((img, idx) => (
                <div key={idx} className={`rounded-xl overflow-hidden relative group cursor-pointer ${idx > 1 ? 'hidden lg:block' : ''} ${otherImages.length === 1 ? 'h-full' : 'h-[calc(50%-0.5rem)]'}`}>
                  <img 
                    src={img.image_url} 
                    alt={`${property.title} - view ${idx + 2}`} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {idx === Math.min(otherImages.length - 1, 2) && property.property_images?.length > 4 && (
                    <div className="absolute inset-0 bg-black/50 flex items-center justify-center text-white font-medium text-lg">
                      +{property.property_images.length - 4} Photos
                    </div>
                  )}
                </div>
              ))}
              
              {otherImages.length === 0 && (
                <>
                  <div className="rounded-xl overflow-hidden bg-gray-200 animate-pulse h-[calc(50%-0.5rem)] flex items-center justify-center text-gray-400">
                    No image
                  </div>
                  <div className="rounded-xl overflow-hidden bg-gray-200 animate-pulse h-[calc(50%-0.5rem)] flex items-center justify-center text-gray-400">
                    No image
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {/* Header Info */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <div className="flex flex-col md:flex-row md:justify-between md:items-start gap-4 mb-4">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>
                    <div className="flex items-center text-gray-500 text-base">
                      <MapPin className="h-5 w-5 mr-1.5 text-blue-600 shrink-0" />
                      <span>{property.street_address}, {property.city}, {property.state} {property.zip_code}</span>
                    </div>
                  </div>
                  <div className="text-left md:text-right">
                    <p className="text-3xl font-extrabold text-blue-600">
                      {formattedPrice}{property.listing_type === 'For_Rent' ? <span className="text-lg font-medium text-gray-400">/mo</span> : ''}
                    </p>
                    <p className="text-gray-500 text-sm mt-1">
                      {property.listing_type === 'For_Sale' ? 'Asking Price' : property.listing_type === 'For_Both' ? 'Buy or Rent' : 'Monthly Rent'}
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-t border-gray-100 mt-6">
                  <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-xl">
                    <Bed className="h-6 w-6 text-gray-400 mb-2" />
                    <span className="font-semibold text-gray-900">{property.bedrooms != null ? `${property.bedrooms} Bed${property.bedrooms !== 1 ? 's' : ''}` : '—'}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-xl">
                    <Bath className="h-6 w-6 text-gray-400 mb-2" />
                    <span className="font-semibold text-gray-900">{property.bathrooms != null ? `${property.bathrooms} Bath${property.bathrooms !== 1 ? 's' : ''}` : '—'}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-xl">
                    <Square className="h-6 w-6 text-gray-400 mb-2" />
                    <span className="font-semibold text-gray-900">{property.area_sqft ? `${Number(property.area_sqft).toLocaleString()} ft²` : '—'}</span>
                  </div>
                  <div className="flex flex-col items-center justify-center p-3 bg-gray-50 rounded-xl">
                    <Calendar className="h-6 w-6 text-gray-400 mb-2" />
                    <span className="font-semibold text-gray-900">{property.parking_spaces ? `${property.parking_spaces} Parking` : (property.is_furnished ? 'Furnished' : 'Unfurnished')}</span>
                  </div>
                </div>
              </div>

              {/* Location */}
              {property.latitude && property.longitude && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                      <MapPin className="h-5 w-5 text-blue-600" /> Location
                    </h2>
                    <a
                      href={`https://www.google.com/maps/dir/?api=1&destination=${property.latitude},${property.longitude}`}
                      target="_blank" rel="noopener noreferrer"
                      className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 font-medium"
                    >
                      Get Directions <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <p className="text-sm text-gray-500 mb-3">
                    {property.street_address}, {property.city}{property.state ? `, ${property.state}` : ''}{property.zip_code ? ` ${property.zip_code}` : ''}
                  </p>
                  <PropertyLocationMap lat={property.latitude} lng={property.longitude} title={property.title} />
                </div>
              )}

              {/* Description */}
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <h2 className="text-xl font-bold text-gray-900 mb-4">About this home</h2>
                <div className="prose max-w-none text-gray-600">
                  <p>{property.description || 'No description available for this property.'}</p>
                </div>
              </div>

              {/* Amenities */}
              {property.property_amenities && property.property_amenities.length > 0 && (
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900 mb-4">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {property.property_amenities.map(({ amenities }) => (
                      <div key={amenities.id} className="flex items-center gap-2 text-gray-700">
                        <CheckCircle2 className="h-5 w-5 text-green-500" />
                        <span>{amenities.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar / Contact Agent */}
            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-4">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                  {owner && (
                    <div className="flex items-center gap-4 mb-5 pb-5 border-b border-gray-100">
                      <div className="h-14 w-14 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
                        <User className="h-7 w-7" />
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900">{owner.first_name} {owner.last_name}</h4>
                        <p className="text-gray-500 text-sm">Property Owner</p>
                      </div>
                    </div>
                  )}
                  <div className="space-y-2 mb-5">
                    {owner?.phone_number && (
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Phone className="h-4 w-4 text-gray-400" /><span>{owner.phone_number}</span>
                      </div>
                    )}
                    {owner?.email && (
                      <div className="flex items-center gap-3 text-sm text-gray-600">
                        <Mail className="h-4 w-4 text-gray-400" /><span className="truncate">{owner.email}</span>
                      </div>
                    )}
                  </div>
                  <PropertyCTA
                    propertyId={property.id}
                    listingType={property.listing_type || 'For_Rent'}
                    askingPrice={formattedPrice}
                  />
                </div>
                <PropertyChat
                  propertyId={property.id}
                  ownerName={owner ? `${owner.first_name} ${owner.last_name}` : null}
                />
              </div>
            </div>
          </div>

          {/* Reviews Section */}
          <div className="mt-8">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">
                  Tenant Reviews
                  {property.reviews?.length > 0 && (
                    <span className="ml-2 text-sm font-normal text-gray-500">({property.reviews.length})</span>
                  )}
                </h2>
                {property.reviews?.length > 0 && (
                  <div className="flex items-center gap-1.5">
                    <div className="flex">
                      {[1,2,3,4,5].map(star => {
                        const avg = property.reviews.reduce((s, r) => s + (r.rating || 0), 0) / property.reviews.length;
                        return (
                          <Star key={star} className={`h-5 w-5 ${star <= Math.round(avg) ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                        );
                      })}
                    </div>
                    <span className="text-sm font-semibold text-gray-900">
                      {(property.reviews.reduce((s, r) => s + (r.rating || 0), 0) / property.reviews.length).toFixed(1)}
                    </span>
                  </div>
                )}
              </div>

              {property.reviews && property.reviews.length > 0 ? (
                <div className="space-y-5">
                  {property.reviews.map((review) => (
                    <div key={review.id} className="pb-5 border-b border-gray-100 last:border-0 last:pb-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <div className="h-9 w-9 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-sm shrink-0">
                            {review.users?.first_name?.[0]}{review.users?.last_name?.[0]}
                          </div>
                          <div>
                            <p className="font-semibold text-gray-900 text-sm">{review.users?.first_name} {review.users?.last_name}</p>
                            <p className="text-xs text-gray-400">{new Date(review.created_at).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
                          </div>
                        </div>
                        {review.rating && (
                          <div className="flex items-center gap-0.5">
                            {[1,2,3,4,5].map(star => (
                              <Star key={star} className={`h-4 w-4 ${star <= review.rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} />
                            ))}
                          </div>
                        )}
                      </div>
                      {review.comments && (
                        <p className="text-gray-600 text-sm ml-12">{review.comments}</p>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-400">
                  <Star className="h-10 w-10 mx-auto mb-2 text-gray-300" />
                  <p className="text-sm">No reviews yet for this property.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
