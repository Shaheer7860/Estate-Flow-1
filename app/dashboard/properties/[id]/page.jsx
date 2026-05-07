'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {
  ArrowLeft, Edit, Bed, Bath, Square, Car, MapPin,
  Phone, Mail, CheckCircle2, Building2,
  ExternalLink, Loader2,
} from 'lucide-react';

const MapView = dynamic(
  () => import('@/components/dashboard/MapView'),
  { ssr: false, loading: () => <div className="h-52 rounded-xl bg-gray-100 animate-pulse" /> }
);

const STATUS_BADGE = {
  Available:   'bg-green-100 text-green-700 border-green-200',
  Leased:      'bg-blue-100 text-blue-700 border-blue-200',
  Pending:     'bg-yellow-100 text-yellow-700 border-yellow-200',
  Rejected:    'bg-red-100 text-red-700 border-red-200',
  Sold:        'bg-gray-100 text-gray-600 border-gray-300',
};

export default function PropertyDetailPage() {
  const { id }  = useParams();
  const router  = useRouter();
  const [property, setProperty] = useState(null);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState('');

  useEffect(() => {
    if (!id) return;
    fetch(`/api/properties/${id}`)
      .then(r => r.ok ? r.json() : Promise.reject())
      .then(setProperty)
      .catch(() => setError('Property not found.'))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return (
    <div className="flex items-center justify-center h-64">
      <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
    </div>
  );

  if (error || !property) return (
    <div className="flex flex-col items-center justify-center h-64 gap-3">
      <Building2 className="h-12 w-12 text-gray-300" />
      <p className="text-gray-500">{error || 'Property not found.'}</p>
      <Link href="/dashboard/properties" className="text-blue-600 text-sm hover:underline">← Back to Properties</Link>
    </div>
  );

  const primaryImg = property.property_images?.find(i => i.is_primary)?.image_url
    || property.property_images?.[0]?.image_url;
  const otherImgs  = property.property_images?.filter(i => i.image_url !== primaryImg) ?? [];
  const owner      = property.users_properties_owner_idTousers;
  const price      = new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(property.base_price);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button onClick={() => router.back()}
            className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <ArrowLeft className="h-4 w-4 text-gray-600 dark:text-gray-300" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900 dark:text-white line-clamp-1">{property.title}</h1>
            <p className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
              <MapPin className="h-3.5 w-3.5" />
              {property.street_address}, {property.city}{property.state ? `, ${property.state}` : ''}
            </p>
          </div>
        </div>
        <Link href={`/dashboard/properties/${id}/edit`}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Edit className="h-4 w-4" /> Edit Property
        </Link>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-3 h-72">
        <div className="md:col-span-3 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
          {primaryImg
            ? <img src={primaryImg} alt={property.title} className="w-full h-full object-cover" />
            : <div className="w-full h-full flex items-center justify-center"><Building2 className="h-12 w-12 text-gray-300" /></div>
          }
        </div>
        <div className="hidden md:flex flex-col gap-3">
          {otherImgs.slice(0, 2).map((img, i) => (
            <div key={i} className="flex-1 rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800">
              <img src={img.image_url} alt={`view ${i + 2}`} className="w-full h-full object-cover" />
            </div>
          ))}
          {otherImgs.length === 0 && (
            <>
              <div className="flex-1 rounded-xl bg-gray-100 dark:bg-gray-800" />
              <div className="flex-1 rounded-xl bg-gray-100 dark:bg-gray-800" />
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left column */}
        <div className="lg:col-span-2 space-y-5">

          {/* Key info */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_BADGE[property.status] ?? 'bg-gray-100 text-gray-600 border-gray-200'}`}>
                {property.status}
              </span>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-indigo-50 text-indigo-700 border-indigo-200">
                {property.listing_type === 'For_Sale' ? 'For Sale' : 'For Rent'}
              </span>
              {property.property_types?.name && (
                <span className="text-xs font-semibold px-2.5 py-1 rounded-full border bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600">
                  {property.property_types.name}
                </span>
              )}
            </div>

            <p className="text-2xl font-extrabold text-indigo-600 mb-4">{price}
              {property.listing_type === 'For_Rent' && <span className="text-sm font-normal text-gray-400">/mo</span>}
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { icon: Bed,    val: property.bedrooms    != null ? `${property.bedrooms} Beds`    : '—', },
                { icon: Bath,   val: property.bathrooms   != null ? `${property.bathrooms} Baths`  : '—', },
                { icon: Square, val: property.area_sqft   ? `${Number(property.area_sqft).toLocaleString()} ft²` : '—', },
                { icon: Car,    val: property.parking_spaces ? `${property.parking_spaces} Parking` : (property.is_furnished ? 'Furnished' : 'Unfurnished'), },
              ].map(({ icon: Icon, val }) => (
                <div key={val} className="flex flex-col items-center p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                  <Icon className="h-5 w-5 text-gray-400 mb-1" />
                  <span className="text-sm font-semibold text-gray-700 dark:text-gray-200">{val}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Description</h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              {property.description || 'No description provided.'}
            </p>
          </div>

          {/* Amenities */}
          {property.property_amenities?.length > 0 && (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
              <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Amenities</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {property.property_amenities.map(({ amenities }) => (
                  <div key={amenities.id} className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300">
                    <CheckCircle2 className="h-4 w-4 text-green-500 shrink-0" />
                    {amenities.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Location map */}
          {property.latitude && property.longitude && (
            <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-base font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-indigo-500" /> Location
                </h2>
                <a href={`https://www.google.com/maps/dir/?api=1&destination=${property.latitude},${property.longitude}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-1 text-xs text-blue-600 hover:text-blue-700">
                  Get Directions <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <MapView lat={property.latitude} lng={property.longitude} title={property.title} />
            </div>
          )}

        </div>

        {/* Right sidebar */}
        <div className="space-y-5">

          {/* Owner card */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">Property Owner</h2>
            {owner ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-11 w-11 rounded-full bg-indigo-100 dark:bg-indigo-900/40 flex items-center justify-center text-indigo-600 font-bold text-sm">
                    {owner.first_name?.[0]}{owner.last_name?.[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 dark:text-white text-sm">{owner.first_name} {owner.last_name}</p>
                    <p className="text-xs text-gray-400">Property Owner</p>
                  </div>
                </div>
                {owner.phone_number && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Phone className="h-4 w-4 text-gray-400" />{owner.phone_number}
                  </div>
                )}
                {owner.email && (
                  <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                    <Mail className="h-4 w-4 text-gray-400" /><span className="truncate">{owner.email}</span>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-sm text-gray-400">No owner info available.</p>
            )}
          </div>

          {/* Metadata */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">Details</h2>
            <dl className="space-y-2.5 text-sm">
              {[
                { label: 'Property ID',  value: `#${property.id}` },
                { label: 'Listed',       value: new Date(property.created_at).toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' }) },
                { label: 'Last Updated', value: new Date(property.updated_at ?? property.created_at).toLocaleDateString('en-PK', { year: 'numeric', month: 'long', day: 'numeric' }) },
                { label: 'City',         value: property.city || '—' },
                { label: 'State',        value: property.state || '—' },
                { label: 'Zip Code',     value: property.zip_code || '—' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-2">
                  <dt className="text-gray-500 dark:text-gray-400 shrink-0">{label}</dt>
                  <dd className="font-medium text-gray-900 dark:text-white text-right">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Quick actions */}
          <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 space-y-2">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-3">Quick Actions</h2>
            <Link href={`/dashboard/properties/${id}/edit`}
              className="flex items-center gap-2 w-full px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg transition-colors justify-center">
              <Edit className="h-4 w-4" /> Edit Property
            </Link>
            <Link href={`/properties/${id}`} target="_blank"
              className="flex items-center gap-2 w-full px-4 py-2.5 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300 text-sm font-medium rounded-lg transition-colors justify-center">
              <ExternalLink className="h-4 w-4" /> View Public Page
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
