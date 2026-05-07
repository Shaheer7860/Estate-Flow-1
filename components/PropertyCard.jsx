'use client';
import Link from 'next/link';
import { useRef } from 'react';
import { MapPin, Bed, Bath, Square } from 'lucide-react';

const LISTING_BADGE = {
  For_Sale: { label: 'For Sale',    cls: 'bg-blue-600 text-white' },
  For_Rent: { label: 'For Rent',    cls: 'bg-emerald-600 text-white' },
  For_Both: { label: 'Buy or Rent', cls: 'bg-purple-600 text-white' },
};

export default function PropertyCard({ property }) {
  const cardRef = useRef(null);

  const imageUrl = property.property_images?.[0]?.image_url ||
    'https://images.unsplash.com/photo-1560518884-ce5872c3666d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80';

  const formattedPrice = new Intl.NumberFormat('en-PK', {
    style: 'currency', currency: 'PKR', maximumFractionDigits: 0,
  }).format(property.base_price);

  function handleMouseMove(e) {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const rotX = ((y - cy) / cy) * -6;
    const rotY = ((x - cx) / cx) * 6;
    card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px)`;
    card.style.boxShadow = `0 20px 40px rgba(99,102,241,0.18)`;
  }

  function handleMouseLeave() {
    const card = cardRef.current;
    if (!card) return;
    card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    card.style.boxShadow = '';
  }

  const badge = LISTING_BADGE[property.listing_type] || LISTING_BADGE.For_Rent;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="card-glow tilt-card bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 overflow-hidden group"
    >
      <Link href={`/properties/${property.id}`} className="block relative">
        <div className="relative h-56 overflow-hidden">
          <img
            src={imageUrl}
            alt={property.title}
            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
          />
          {/* Gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />
          <div className="absolute top-3 left-3 flex gap-2">
            <span className={`text-xs font-bold px-2.5 py-1 rounded-full shadow-sm ${badge.cls}`}>
              {badge.label}
            </span>
            <span className="glass text-gray-800 text-xs font-semibold px-2.5 py-1 rounded-full">
              {property.property_types?.name || 'Property'}
            </span>
          </div>
        </div>
      </Link>

      <div className="p-5">
        <div className="mb-1.5 flex items-baseline gap-1">
          <p className="text-2xl font-extrabold gradient-text">{formattedPrice}</p>
          {property.listing_type === 'For_Rent' && (
            <span className="text-sm text-gray-400 dark:text-gray-500 font-medium">/mo</span>
          )}
        </div>

        <Link href={`/properties/${property.id}`}>
          <h3 className="text-base font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 underline-anim hover:text-indigo-600 transition-colors">
            {property.title}
          </h3>
        </Link>

        <div className="flex items-center text-gray-400 dark:text-gray-500 text-xs mb-4">
          <MapPin className="h-3.5 w-3.5 mr-1 shrink-0" />
          <span className="line-clamp-1">
            {property.street_address}, {property.city}, {property.state}
          </span>
        </div>

        <div className="gradient-divider mb-4" />

        <div className="grid grid-cols-3 gap-2">
          {[
            { Icon: Bed,    val: property.bedrooms  != null ? `${property.bedrooms} Bed`   : '—' },
            { Icon: Bath,   val: property.bathrooms != null ? `${property.bathrooms} Bath`  : '—' },
            { Icon: Square, val: property.area_sqft  ? `${Number(property.area_sqft).toLocaleString()} ft²` : '—' },
          ].map(({ Icon, val }) => (
            <div key={val} className="flex items-center text-xs text-gray-500 dark:text-gray-400 font-medium">
              <Icon className="h-3.5 w-3.5 mr-1 text-indigo-400 shrink-0" />
              {val}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
