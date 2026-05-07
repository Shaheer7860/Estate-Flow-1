'use client';

import { useState, useEffect } from 'react';
import { Search, MapPin, Home, X } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function StickySearch() {
  const [visible, setVisible] = useState(false);
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const router = useRouter();

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 560);
    }
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city.trim()) params.set('city', city.trim());
    if (type) params.set('type', type);
    router.push(`/properties${params.toString() ? '?' + params.toString() : ''}`);
  }

  return (
    <div
      className={`fixed top-16 left-0 right-0 z-40 transition-all duration-300 ease-in-out ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-lg shadow-gray-200/50">
        <div className="max-w-3xl mx-auto px-4 py-2.5">
          <form onSubmit={handleSearch} className="flex items-center gap-2">

            {/* City input */}
            <div className="flex-1 flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-200 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
              <MapPin className="h-3.5 w-3.5 text-gray-400 shrink-0" />
              <input
                value={city}
                onChange={e => setCity(e.target.value)}
                type="text"
                placeholder="City or area..."
                className="w-full text-gray-900 placeholder-gray-400 outline-none text-sm bg-transparent"
              />
              {city && (
                <button
                  type="button"
                  onClick={() => setCity('')}
                  className="text-gray-300 hover:text-gray-500 transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Type select */}
            <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-3 py-2 border border-gray-200 focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-100 transition-all">
              <Home className="h-3.5 w-3.5 text-gray-400 shrink-0" />
              <select
                value={type}
                onChange={e => setType(e.target.value)}
                className="text-gray-900 outline-none appearance-none text-sm bg-transparent min-w-[120px]"
              >
                <option value="">All Types</option>
                <option value="apartment">Apartment</option>
                <option value="house">House</option>
                <option value="villa">Villa</option>
                <option value="studio">Studio</option>
                <option value="penthouse">Penthouse</option>
              </select>
            </div>

            {/* Search button */}
            <button
              type="submit"
              className="logo-gradient text-white font-semibold py-2.5 px-5 rounded-xl text-sm flex items-center gap-1.5 hover:opacity-90 transition-opacity shrink-0 shadow-md"
            >
              <Search className="h-3.5 w-3.5" />
              Search
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}
