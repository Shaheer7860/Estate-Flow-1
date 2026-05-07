'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Building2, MapPin, DollarSign, Loader2, CheckCircle2, Upload, X, Star } from 'lucide-react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const LocationPicker = dynamic(
  () => import('@/components/dashboard/LocationPicker'),
  { ssr: false, loading: () => <div className="h-80 rounded-xl bg-gray-100 animate-pulse" /> }
);

export default function EditPropertyPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id;

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    title: '', description: '', street_address: '', city: '', state: '',
    zip_code: '', base_price: '', status: 'Available', property_type_id: '',
  });
  const [pin, setPin] = useState({ lat: '', lng: '' });
  const [existingImages, setExistingImages] = useState([]);
  const [keepImageIds, setKeepImageIds] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [propertyTypes, setPropertyTypes] = useState([]);

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch(`/api/properties/${id}`);
        if (!res.ok) throw new Error();
        const data = await res.json();
        setFormData({
          title: data.title || '',
          description: data.description || '',
          street_address: data.street_address || '',
          city: data.city || '',
          state: data.state || '',
          zip_code: data.zip_code || '',
          base_price: data.base_price?.toString() || '',
          status: data.status || 'Available',
          property_type_id: data.property_type_id?.toString() || '',
        });
        if (data.latitude && data.longitude) {
          setPin({ lat: data.latitude.toString(), lng: data.longitude.toString() });
        }
        const imgs = data.property_images || [];
        setExistingImages(imgs);
        setKeepImageIds(imgs.map(img => img.id));
      } catch {
        setError('Failed to load property data.');
      } finally {
        setIsLoading(false);
      }
    }
    if (id) load();
  }, [id]);

  useEffect(() => {
    fetch('/api/property-types')
      .then(r => r.ok ? r.json() : [])
      .then(data => setPropertyTypes(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  function handleChange(e) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  }

  function handleImageUpload(files) {
    Array.from(files)
      .filter(f => f.type.startsWith('image/') && f.size <= 5 * 1024 * 1024)
      .forEach(file => {
        const reader = new FileReader();
        reader.onload = (e) => setNewImages(prev => [...prev, { file, preview: e.target.result, name: file.name }]);
        reader.readAsDataURL(file);
      });
  }

  function removeExistingImage(imgId) {
    setKeepImageIds(prev => prev.filter(i => i !== imgId));
  }

  function restoreExistingImage(imgId) {
    setKeepImageIds(prev => [...prev, imgId]);
  }

  function removeNewImage(idx) {
    setNewImages(prev => prev.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('title', formData.title);
      fd.append('description', formData.description);
      fd.append('street_address', formData.street_address);
      fd.append('city', formData.city);
      fd.append('state', formData.state);
      fd.append('zip_code', formData.zip_code);
      if (pin.lat) fd.append('latitude',  pin.lat);
      if (pin.lng) fd.append('longitude', pin.lng);
      fd.append('base_price', formData.base_price);
      fd.append('status', formData.status);
      fd.append('property_type_id', formData.property_type_id);
      fd.append('keep_image_ids', JSON.stringify(keepImageIds));
      newImages.forEach(img => fd.append('images', img.file));

      const res = await fetch(`/api/properties/${id}`, { method: 'PATCH', body: fd });
      if (!res.ok) throw new Error();
      setSuccess(true);
      setTimeout(() => router.push('/dashboard/properties'), 1500);
    } catch {
      setError('Failed to save changes. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="h-8 w-8 text-blue-600 animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/properties"
          className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Property</h1>
          <p className="text-gray-500 mt-0.5">Update the details for this property listing.</p>
        </div>
      </div>

      {success && (
        <div className="flex items-center gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700">
          <CheckCircle2 className="h-5 w-5 shrink-0" />
          <span className="font-medium">Property updated successfully! Redirecting...</span>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <Building2 className="h-5 w-5 text-blue-600" />
            <h2 className="text-lg font-semibold text-gray-900">Basic Information</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Title *</label>
              <input type="text" name="title" required value={formData.title} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="e.g. Luxury Downtown Apartment" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Property Type</label>
              <select name="property_type_id" value={formData.property_type_id} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white">
                <option value="">Select Type</option>
                {propertyTypes.map(t => (
                  <option key={t.id} value={t.id}>{t.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Status *</label>
              <select name="status" value={formData.status} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white">
                <option value="Available">Available</option>
                <option value="Leased">Leased</option>
              </select>
            </div>
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Description</label>
              <textarea name="description" rows={4} value={formData.description} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all resize-none"
                placeholder="Describe the property..." />
            </div>
          </div>
        </div>

        {/* Location */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <MapPin className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-semibold text-gray-900">Location Details</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Street Address *</label>
              <input type="text" name="street_address" required value={formData.street_address} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="123 Main St" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">City *</label>
              <input type="text" name="city" required value={formData.city} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="New York" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">State</label>
              <input type="text" name="state" value={formData.state} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="NY" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">ZIP Code</label>
              <input type="text" name="zip_code" value={formData.zip_code} onChange={handleChange}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="75500" />
            </div>
          </div>

          {/* Map pin picker */}
          <div className="pt-1">
            <label className="block text-sm font-medium text-gray-700 mb-2">Pin Exact Location on Map</label>
            <LocationPicker value={pin} onChange={setPin}
              onGeocode={detected => setFormData(prev => ({
                ...prev,
                street_address: detected.street_address || prev.street_address,
                city:           detected.city      || prev.city,
                state:          detected.state     || prev.state,
                zip_code:       detected.zip_code  || prev.zip_code,
              }))}
            />
          </div>
        </div>

        {/* Financials */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <DollarSign className="h-5 w-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Pricing</h2>
          </div>
          <div className="max-w-xs">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Base Price / Rent *</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-gray-500 text-xs font-medium">PKR</span>
              <input type="number" name="base_price" required min="0" step="0.01"
                value={formData.base_price} onChange={handleChange}
                className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                placeholder="0.00" />
            </div>
          </div>
        </div>

        {/* Images */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-5">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <Upload className="h-5 w-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Property Images</h2>
            <span className="ml-auto text-xs text-gray-400">
              {keepImageIds.length} existing · {newImages.length} new
            </span>
          </div>

          {/* Existing images */}
          {existingImages.length > 0 && (
            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-700">Current Images</p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {existingImages.map((img) => {
                  const kept = keepImageIds.includes(img.id);
                  return (
                    <div key={img.id} className={`relative group aspect-square rounded-lg overflow-hidden border-2 transition-all ${kept ? 'border-gray-200' : 'border-red-400 opacity-50'}`}>
                      <img src={img.image_url} alt="property" className="w-full h-full object-cover" />
                      {img.is_primary && kept && (
                        <span className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded flex items-center gap-0.5">
                          <Star className="h-3 w-3" /> Primary
                        </span>
                      )}
                      {kept ? (
                        <button type="button" onClick={() => removeExistingImage(img.id)}
                          className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                          <X className="h-3 w-3" />
                        </button>
                      ) : (
                        <button type="button" onClick={() => restoreExistingImage(img.id)}
                          className="absolute inset-0 flex items-center justify-center bg-black/40 text-white text-xs font-medium">
                          Restore
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
              <p className="text-xs text-gray-400">Hover an image and click ✕ to remove it. Click "Restore" to undo.</p>
            </div>
          )}

          {/* New image upload */}
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700">Add More Images</p>
            <div
              className={`border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${isDragging ? 'border-purple-400 bg-purple-50' : 'border-gray-300 bg-gray-50 hover:bg-gray-100'}`}
              onDrop={(e) => { e.preventDefault(); setIsDragging(false); handleImageUpload(e.dataTransfer.files); }}
              onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
              onDragLeave={() => setIsDragging(false)}
              onClick={() => document.getElementById('edit-file-input').click()}
            >
              <Upload className="h-6 w-6 text-gray-400 mx-auto mb-1.5" />
              <p className="text-sm font-medium text-gray-700">Click or drag photos here</p>
              <p className="text-xs text-gray-400 mt-0.5">PNG, JPG (max 5 MB each)</p>
              <input id="edit-file-input" type="file" multiple accept="image/*" className="hidden"
                onChange={(e) => handleImageUpload(e.target.files)} />
            </div>
            {newImages.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {newImages.map((img, i) => (
                  <div key={i} className="relative group aspect-square rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                    <img src={img.preview} alt={img.name} className="w-full h-full object-cover" />
                    <button type="button" onClick={() => removeNewImage(i)}
                      className="absolute top-1 right-1 p-1 bg-red-500 text-white rounded-full opacity-0 group-hover:opacity-100 transition-opacity">
                      <X className="h-3 w-3" />
                    </button>
                    <div className="absolute bottom-0 left-0 right-0 bg-black/50 text-white text-xs p-1 truncate">{img.name}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4 pt-2">
          <button type="submit" disabled={isSubmitting || success}
            className="flex items-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white rounded-lg font-medium transition-colors">
            {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : 'Save Changes'}
          </button>
          <Link href="/dashboard/properties"
            className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors">
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}
