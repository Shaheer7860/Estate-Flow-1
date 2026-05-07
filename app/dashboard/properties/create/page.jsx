'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Upload, Building2, MapPin, DollarSign, X, BedDouble, Bath, Square, Car, Sofa } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const LocationPicker = dynamic(
  () => import('@/components/dashboard/LocationPicker'),
  { ssr: false, loading: () => <div className="h-80 rounded-xl bg-gray-100 animate-pulse" /> }
);

export default function CreatePropertyPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [propertyTypes, setPropertyTypes] = useState([]);
  const [owners, setOwners] = useState([]);
  const [uploadedImages, setUploadedImages] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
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
    async function loadDropdowns() {
      try {
        const [typesRes, usersRes] = await Promise.all([
          fetch('/api/property-types').catch(() => null),
          fetch('/api/users?role=Owner').catch(() => null),
        ]);
        if (typesRes?.ok) setPropertyTypes(await typesRes.json());
        if (usersRes?.ok) setOwners(await usersRes.json());
      } catch {}
    }
    loadDropdowns();
  }, []);

  const handleImageUpload = (files) => {
    const imageFiles = Array.from(files).filter(file => 
      file.type.startsWith('image/') && file.size <= 5 * 1024 * 1024 // 5MB limit
    );
    
    imageFiles.forEach(file => {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImages(prev => [...prev, {
          file,
          preview: e.target.result,
          name: file.name
        }]);
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    handleImageUpload(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const removeImage = (index) => {
    setUploadedImages(prev => prev.filter((_, i) => i !== index));
  };

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    
    const form = new FormData(e.currentTarget);
    
    // Create FormData for multipart/form-data (supports file uploads)
    const formData = new FormData();
    
    // Add all form fields
    formData.append('title', form.get('title'));
    formData.append('description', form.get('description'));
    formData.append('street_address', addr.street_address);
    formData.append('city', addr.city);
    formData.append('state', addr.state);
    formData.append('zip_code', addr.zip_code);
    if (pin.lat) formData.append('latitude',  pin.lat);
    if (pin.lng) formData.append('longitude', pin.lng);
    formData.append('base_price', form.get('base_price'));
    formData.append('status', form.get('status'));
    formData.append('property_type_id', form.get('property_type_id'));
    formData.append('owner_id', form.get('owner_id'));
    formData.append('bedrooms', form.get('bedrooms'));
    formData.append('bathrooms', form.get('bathrooms'));
    formData.append('area_sqft', form.get('area_sqft'));
    formData.append('is_furnished', form.get('is_furnished') ? '1' : '0');
    formData.append('parking_spaces', form.get('parking_spaces') || '0');
    
    // Add images
    uploadedImages.forEach((image, index) => {
      formData.append(`images`, image.file);
    });
    
    try {
      const res = await fetch('/api/properties', {
        method: 'POST',
        body: formData, // Don't set Content-Type header, let browser set it for FormData
      });
      
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create property.');
      }
      
      router.push('/dashboard/properties');
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setIsSubmitting(false);
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link 
          href="/dashboard/properties"
          className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Add New Property</h1>
          <p className="text-gray-500 mt-1">Create a new property listing in the system.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info Section */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <Building2 className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Basic Information</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Title *</label>
              <input 
                type="text" 
                name="title"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="e.g. Luxury Downtown Apartment"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Property Type *</label>
              <select 
                name="property_type_id"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
              >
                <option value="">Select Type</option>
                {propertyTypes.length > 0 ? propertyTypes.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                )) : (
                  <>
                    <option value="1">Apartment</option>
                    <option value="2">House</option>
                    <option value="3">Commercial</option>
                    <option value="4">Villa</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status *</label>
              <select 
                name="status"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
              >
                <option value="Available">Available</option>
                <option value="Pending">Pending</option>
                <option value="Leased">Leased</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>

            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
              <textarea 
                name="description"
                rows={4}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder="Describe the property..."
              />
            </div>
          </div>
        </div>

        {/* Property Details */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <BedDouble className="h-5 w-5 text-teal-600" />
            <h2 className="text-lg font-semibold text-gray-900">Property Details</h2>
            <span className="ml-auto text-xs text-gray-400">These power the search filters</span>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><BedDouble className="h-3.5 w-3.5 text-gray-400" /> Bedrooms</label>
              <input type="number" name="bedrooms" min="0" max="20" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="e.g. 3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><Bath className="h-3.5 w-3.5 text-gray-400" /> Bathrooms</label>
              <input type="number" name="bathrooms" min="0" max="20" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="e.g. 2" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><Square className="h-3.5 w-3.5 text-gray-400" /> Area (sq ft)</label>
              <input type="number" name="area_sqft" min="0" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="e.g. 1200" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1"><Car className="h-3.5 w-3.5 text-gray-400" /> Parking Spaces</label>
              <input type="number" name="parking_spaces" min="0" defaultValue="0" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" placeholder="0" />
            </div>
            <div className="flex items-center gap-3 mt-6">
              <input type="checkbox" name="is_furnished" id="admin_is_furnished" className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
              <label htmlFor="admin_is_furnished" className="flex items-center gap-1 text-sm font-medium text-gray-700">
                <Sofa className="h-4 w-4 text-gray-400" /> Furnished
              </label>
            </div>
          </div>
        </div>

        {/* Location Section */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <MapPin className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Location Details</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-1 md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1">Street Address *</label>
              <input 
                type="text" 
                name="street_address"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="House 12, Street 4, Block B"
                value={addr.street_address}
                onChange={e => setAddr(p => ({ ...p, street_address: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">City *</label>
              <input 
                type="text" 
                name="city"
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Karachi"
                value={addr.city}
                onChange={e => setAddr(p => ({ ...p, city: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">State / Province</label>
              <input 
                type="text" 
                name="state"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="Sindh"
                value={addr.state}
                onChange={e => setAddr(p => ({ ...p, state: e.target.value }))}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Zip / Postal Code</label>
              <input 
                type="text" 
                name="zip_code"
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="75500"
                value={addr.zip_code}
                onChange={e => setAddr(p => ({ ...p, zip_code: e.target.value }))}
              />
            </div>
          </div>

          {/* Map pin picker */}
          <div className="pt-2">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pin Exact Location on Map <span className="text-gray-400 font-normal text-xs">(click to auto-fill address)</span></label>
            <LocationPicker value={pin} onChange={setPin} onGeocode={handleGeocode} />
          </div>
        </div>

        {/* Pricing & Management */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <DollarSign className="h-5 w-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Financials & Management</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Base Price / Rent *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 sm:text-sm font-medium">PKR</span>
                </div>
                <input 
                  type="number" 
                  required
                  min="0"
                  step="0.01"
                  name="base_price"
                  className="w-full pl-14 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-sm font-medium text-gray-700">Owner *</label>
                <Link href="/dashboard/users" className="text-xs text-blue-600 hover:text-blue-700 font-medium">
                  + Add Owner
                </Link>
              </div>
              <select 
                name="owner_id"
                required
                disabled={owners.length === 0}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white disabled:bg-gray-50 disabled:text-gray-400"
              >
                <option value="">{owners.length === 0 ? 'No owners — click + Add Owner above' : 'Select Owner'}</option>
                {owners.map(u => (
                  <option key={u.id} value={u.id}>{u.first_name} {u.last_name} ({u.email})</option>
                ))}
              </select>
              {owners.length === 0 && (
                <p className="mt-1.5 text-xs text-amber-600">
                  Go to <Link href="/dashboard/users" className="underline font-medium">Users &amp; Roles</Link> and create a user with the <strong>Owner</strong> role first.
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <Upload className="h-5 w-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Property Images</h2>
            <span className="text-sm text-gray-500 ml-auto">{uploadedImages.length} images selected</span>
          </div>

          {/* Upload Area */}
          <div 
            className={`border-2 border-dashed rounded-xl p-8 flex flex-col items-center justify-center text-center transition-colors cursor-pointer ${
              isDragging 
                ? 'border-purple-400 bg-purple-50' 
                : 'border-gray-300 bg-gray-50 hover:bg-gray-100'
            }`}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onClick={() => document.getElementById('file-input').click()}
          >
            <div className="p-3 bg-white rounded-full shadow-sm mb-4">
              <Upload className="h-6 w-6 text-gray-500" />
            </div>
            <p className="text-sm font-medium text-gray-900">Click to upload or drag and drop</p>
            <p className="text-xs text-gray-500 mt-1">PNG, JPG or GIF (max. 5MB per file)</p>
            <input
              id="file-input"
              type="file"
              multiple
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageUpload(e.target.files)}
            />
          </div>

          {/* Image Previews */}
          {uploadedImages.length > 0 && (
            <div className="space-y-4">
              <h3 className="text-sm font-medium text-gray-700">Image Previews</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {uploadedImages.map((image, index) => (
                  <div key={index} className="relative group">
                    <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 border border-gray-200">
                      <img
                        src={image.preview}
                        alt={image.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => removeImage(index)}
                      className="absolute -top-2 -right-2 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="h-3 w-3" />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-50 text-white text-xs p-1 truncate">
                      {image.name}
                    </div>
                    {index === 0 && (
                      <div className="absolute top-2 left-2 bg-blue-500 text-white text-xs px-2 py-1 rounded">
                        Primary
                      </div>
                    )}
                  </div>
                ))}
              </div>
              <p className="text-xs text-gray-500">First image will be set as primary. Click X to remove images.</p>
            </div>
          )}
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <Link 
            href="/dashboard/properties"
            className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-70 flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Saving...
              </>
            ) : (
              'Save Property'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
