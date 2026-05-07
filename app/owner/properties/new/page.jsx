'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowLeft, Building2, MapPin, DollarSign, Upload, X, BedDouble, Bath, Square, Car, Sofa } from 'lucide-react';
import { getSession } from '@/lib/session';

const LocationPicker = dynamic(
  () => import('@/components/dashboard/LocationPicker'),
  { ssr: false, loading: () => <div className="h-64 rounded-xl bg-gray-100 animate-pulse" /> }
);

export default function OwnerNewPropertyPage() {
  const router = useRouter();
  const [propertyTypes, setPropertyTypes] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [owner, setOwner] = useState(null);
  const [pin, setPin] = useState({ lat: '', lng: '' });
  const [addr, setAddr] = useState({ street_address: '', city: '', state: '', zip_code: '' });

  function handleGeocode(detected) {
    setAddr(prev => ({
      street_address: detected.street_address || prev.street_address,
      city:           detected.city      || prev.city,
      state:          detected.state     || prev.state,
      zip_code:       detected.zip_code  || prev.zip_code,
    }));
  }

  useEffect(() => {
    const session = getSession();
    if (session) setOwner(session);
    fetch('/api/property-types').then(r => r.ok ? r.json() : []).then(setPropertyTypes).catch(() => {});
  }, []);

  const handleImageUpload = (files) => {
    Array.from(files).filter(f => f.type.startsWith('image/') && f.size <= 5 * 1024 * 1024).forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => setUploadedImages(prev => [...prev, { file, preview: e.target.result, name: file.name }]);
      reader.readAsDataURL(file);
    });
  };

  async function handleSubmit(e) {
    e.preventDefault();
    if (!owner) return;
    setIsSubmitting(true);
    setError('');

    const form = e.currentTarget;
    const el = (name) => form.elements[name];
    const fd = new FormData();
    fd.append('owner_id',         owner.id);
    fd.append('title',            el('title').value);
    fd.append('description',      el('description').value);
    fd.append('property_type_id', el('property_type_id').value);
    fd.append('street_address',   addr.street_address);
    fd.append('city',             addr.city);
    fd.append('state',            addr.state);
    fd.append('zip_code',         addr.zip_code);
    fd.append('listing_type',     el('listing_type').value);
    fd.append('base_price',       el('base_price').value);
    fd.append('bedrooms',         el('bedrooms').value);
    fd.append('bathrooms',        el('bathrooms').value);
    fd.append('area_sqft',        el('area_sqft').value);
    fd.append('is_furnished',     el('is_furnished').checked ? '1' : '0');
    fd.append('parking_spaces',   el('parking_spaces').value);
    fd.append('status',           'Pending');
    if (pin.lat) fd.append('latitude',  pin.lat);
    if (pin.lng) fd.append('longitude', pin.lng);
    uploadedImages.forEach(img => fd.append('images', img.file));

    try {
      const res = await fetch('/api/properties', { method: 'POST', body: fd });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || 'Submission failed.');
      }
      router.push('/owner/dashboard');
    } catch (err) {
      setError(err.message);
      setIsSubmitting(false);
    }
  }

  const inputCls = "w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 focus:border-transparent outline-none transition-all text-sm";
  const labelCls = "block text-sm font-medium text-gray-700 mb-1";

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/owner/dashboard" className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Submit Property</h1>
          <p className="text-gray-500 mt-0.5 text-sm">Your listing will go live once approved by admin.</p>
        </div>
      </div>

      {error && <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>}

      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-800">
        <strong>Review Process:</strong> After submission your property will be reviewed by our admin team. You'll see its status change from <em>Awaiting Approval</em> to <em>Approved & Live</em> or <em>Rejected</em> in your dashboard.
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <Building2 className="h-5 w-5 text-orange-500" />
            <h2 className="text-base font-semibold text-gray-900">Basic Information</h2>
          </div>
          <div>
            <label className={labelCls}>Property Title *</label>
            <input name="title" required className={inputCls} placeholder="e.g. Spacious 3-Bed Apartment in Gulshan" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Property Type *</label>
              <select name="property_type_id" required className={inputCls + ' bg-white'}>
                <option value="">Select Type</option>
                {propertyTypes.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </div>
            <div>
              <label className={labelCls}>Listing Purpose *</label>
              <select name="listing_type" required className={inputCls + ' bg-white'}>
                <option value="For_Rent">For Rent</option>
                <option value="For_Sale">For Sale</option>
              </select>
            </div>
          </div>
          <div>
            <label className={labelCls}>Asking / Rent Price (PKR) *</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-medium">PKR</span>
              <input name="base_price" type="number" min="0" required className={inputCls + ' pl-14'} placeholder="0" />
            </div>
          </div>
          <div>
            <label className={labelCls}>Description</label>
            <textarea name="description" rows={4} className={inputCls + ' resize-none'} placeholder="Describe the property — amenities, nearby landmarks, condition..." />
          </div>
        </div>

        {/* Property Details */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <BedDouble className="h-5 w-5 text-orange-500" />
            <h2 className="text-base font-semibold text-gray-900">Property Details</h2>
            <span className="ml-auto text-xs text-gray-400">Used for search filters</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className={labelCls + ' flex items-center gap-1'}><BedDouble className="h-3.5 w-3.5 text-gray-400" />Bedrooms</label>
              <input name="bedrooms" type="number" min="0" max="20" className={inputCls} placeholder="e.g. 3" />
            </div>
            <div>
              <label className={labelCls + ' flex items-center gap-1'}><Bath className="h-3.5 w-3.5 text-gray-400" />Bathrooms</label>
              <input name="bathrooms" type="number" min="0" max="20" className={inputCls} placeholder="e.g. 2" />
            </div>
            <div>
              <label className={labelCls + ' flex items-center gap-1'}><Square className="h-3.5 w-3.5 text-gray-400" />Area (sq ft)</label>
              <input name="area_sqft" type="number" min="0" className={inputCls} placeholder="e.g. 1200" />
            </div>
            <div>
              <label className={labelCls + ' flex items-center gap-1'}><Car className="h-3.5 w-3.5 text-gray-400" />Parking Spaces</label>
              <input name="parking_spaces" type="number" min="0" defaultValue="0" className={inputCls} placeholder="0" />
            </div>
            <div className="flex items-center gap-3 mt-6">
              <input name="is_furnished" id="is_furnished" type="checkbox" className="h-4 w-4 rounded border-gray-300 text-orange-500 focus:ring-orange-400" />
              <label htmlFor="is_furnished" className="flex items-center gap-1 text-sm font-medium text-gray-700">
                <Sofa className="h-4 w-4 text-gray-400" /> Furnished
              </label>
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <MapPin className="h-5 w-5 text-orange-500" />
            <h2 className="text-base font-semibold text-gray-900">Location</h2>
          </div>
          <div>
            <label className={labelCls}>Street Address *</label>
            <input name="street_address" required className={inputCls} placeholder="House 12, Street 4, Block B"
              value={addr.street_address} onChange={e => setAddr(p => ({ ...p, street_address: e.target.value }))} />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div className="col-span-2">
              <label className={labelCls}>City *</label>
              <input name="city" required className={inputCls} placeholder="Karachi"
                value={addr.city} onChange={e => setAddr(p => ({ ...p, city: e.target.value }))} />
            </div>
            <div>
              <label className={labelCls}>Province</label>
              <input name="state" className={inputCls} placeholder="Sindh"
                value={addr.state} onChange={e => setAddr(p => ({ ...p, state: e.target.value }))} />
            </div>
          </div>
          <div className="w-1/3">
            <label className={labelCls}>Postal Code</label>
            <input name="zip_code" className={inputCls} placeholder="75500"
              value={addr.zip_code} onChange={e => setAddr(p => ({ ...p, zip_code: e.target.value }))} />
          </div>
          <div>
            <label className={labelCls}>Pin Location on Map <span className="text-gray-400 font-normal">(click to auto-fill address)</span></label>
            <LocationPicker value={pin} onChange={setPin} onGeocode={handleGeocode} />
          </div>
        </div>

        {/* Images */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
            <Upload className="h-5 w-5 text-orange-500" />
            <h2 className="text-base font-semibold text-gray-900">Property Photos</h2>
            <span className="ml-auto text-xs text-gray-400">{uploadedImages.length} selected</span>
          </div>
          <div
            className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${isDragging ? 'border-orange-400 bg-orange-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
            onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleImageUpload(e.dataTransfer.files); }}
            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
            onDragLeave={() => setIsDragging(false)}
            onClick={() => document.getElementById('owner-file-input').click()}
          >
            <Upload className="h-7 w-7 text-gray-400 mx-auto mb-2" />
            <p className="text-sm font-medium text-gray-700">Click or drag photos here</p>
            <p className="text-xs text-gray-400 mt-1">PNG, JPG (max 5 MB each)</p>
            <input id="owner-file-input" type="file" multiple accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e.target.files)} />
          </div>
          {uploadedImages.length > 0 && (
            <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
              {uploadedImages.map((img, i) => (
                <div key={i} className="relative group aspect-square rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                  <img src={img.preview} alt={img.name} className="w-full h-full object-cover" />
                  {i === 0 && <span className="absolute top-1 left-1 bg-orange-500 text-white text-xs px-1.5 py-0.5 rounded">Primary</span>}
                  <button type="button" onClick={() => setUploadedImages(p => p.filter((_, j) => j !== i))}
                    className="absolute top-1 right-1 p-0.5 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex items-center justify-end gap-4 pb-4">
          <Link href="/owner/dashboard" className="px-5 py-2.5 border border-gray-300 rounded-lg text-gray-700 text-sm font-medium hover:bg-gray-50 transition-colors">
            Cancel
          </Link>
          <button type="submit" disabled={isSubmitting}
            className="px-6 py-2.5 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-70 flex items-center gap-2"
          >
            {isSubmitting ? <div className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> : null}
            {isSubmitting ? 'Submitting...' : 'Submit for Approval'}
          </button>
        </div>
      </form>
    </div>
  );
}
