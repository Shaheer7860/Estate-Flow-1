'use client';

import Link from 'next/link';
import { Search, Home, MapPin, TrendingUp, Bed, Bath, Maximize2, Star, Shield, CheckCircle, X } from 'lucide-react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

const PREVIEW_CARDS = [
  {
    title: 'Luxury Villa, DHA Phase 6',
    city: 'Lahore',
    price: 'PKR 2.5 Cr',
    beds: 5, baths: 4, area: '4,200',
    badge: 'For Sale',
    badgeClass: 'bg-violet-500',
    img: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=600&q=80',
    rating: '4.9',
  },
  {
    title: 'Modern Apartment, Clifton',
    city: 'Karachi',
    price: 'PKR 85,000/mo',
    beds: 3, baths: 2, area: '1,800',
    badge: 'For Rent',
    badgeClass: 'bg-blue-500',
    img: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=600&q=80',
    rating: '4.7',
  },
];

const STATS = [
  { label: 'Properties', value: '500+' },
  { label: 'Verified Owners', value: '50+' },
  { label: 'Cities', value: '20+' },
  { label: 'Happy Clients', value: '1,000+' },
];

const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi', 'Peshawar'];

export default function Hero() {
  const [city, setCity] = useState('');
  const [type, setType] = useState('');
  const router = useRouter();

  function handleSearch(e) {
    e.preventDefault();
    const params = new URLSearchParams();
    if (city.trim()) params.set('city', city.trim());
    if (type) params.set('type', type);
    router.push(`/properties${params.toString() ? '?' + params.toString() : ''}`);
  }

  return (
    <section className="relative min-h-[680px] flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70">
      {/* Background orbs */}
      <div className="absolute top-[-80px] right-[-80px] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-indigo-100/70 to-violet-100/50 blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-60px] left-[-60px] w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-blue-100/60 to-cyan-100/40 blur-3xl pointer-events-none" />
      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── LEFT: Copy + Search ── */}
          <div>
            <div className="inline-flex items-center gap-2 bg-indigo-600/10 border border-indigo-200/70 text-indigo-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider">
              <TrendingUp className="h-3.5 w-3.5" />
              Pakistan's Trusted Property Platform
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-5">
              Find Your{' '}
              <span className="gradient-text">Dream Property</span>
              <br />in Pakistan
            </h1>

            <p className="text-lg text-gray-500 mb-8 leading-relaxed max-w-lg">
              Browse verified listings from trusted owners across Karachi, Lahore, Islamabad and more — all in one place.
            </p>

            {/* Search form */}
            <form onSubmit={handleSearch} className="bg-white rounded-2xl p-2 shadow-xl shadow-indigo-100/60 border border-gray-100/80 flex flex-col sm:flex-row gap-2 mb-5">
              <div className="flex-1 flex items-center gap-2 px-4 py-2.5">
                <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
                <input
                  value={city}
                  onChange={e => setCity(e.target.value)}
                  type="text"
                  placeholder="City or area..."
                  className="w-full text-gray-900 placeholder-gray-400 outline-none text-sm"
                />
                {city && (
                  <button type="button" onClick={() => setCity('')} className="text-gray-300 hover:text-gray-500 transition-colors">
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 sm:border-l border-gray-100">
                <Home className="h-4 w-4 text-gray-400 shrink-0" />
                <select
                  value={type}
                  onChange={e => setType(e.target.value)}
                  className="text-gray-900 outline-none appearance-none text-sm bg-transparent min-w-[130px]"
                >
                  <option value="">Property Type</option>
                  <option value="apartment">Apartment</option>
                  <option value="house">House</option>
                  <option value="villa">Villa</option>
                  <option value="studio">Studio</option>
                  <option value="penthouse">Penthouse</option>
                </select>
              </div>
              <button
                type="submit"
                className="logo-gradient text-white font-semibold py-3 px-7 rounded-xl text-sm flex items-center gap-2 justify-center hover:opacity-90 transition-opacity shrink-0"
              >
                <Search className="h-4 w-4" />
                Search
              </button>
            </form>

            {/* City chips */}
            <div className="flex flex-wrap items-center gap-2 mb-10">
              <span className="text-gray-400 text-xs mr-1">Popular:</span>
              {CITIES.map(c => (
                <Link
                  key={c}
                  href={`/properties?city=${c}`}
                  className="text-gray-600 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 px-3 py-1 rounded-full transition-all text-xs font-medium"
                >
                  {c}
                </Link>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-4 gap-4 max-w-sm">
              {STATS.map(({ label, value }) => (
                <div key={label}>
                  <div className="text-2xl font-extrabold gradient-text leading-none">{value}</div>
                  <div className="text-[11px] text-gray-400 mt-1 leading-tight">{label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT: Floating property cards ── */}
          <div className="hidden lg:block relative h-[520px]">
            {/* Glow blob */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 rounded-full bg-gradient-to-br from-indigo-200/60 to-violet-200/40 blur-3xl pointer-events-none" />

            {/* Card 1 — back card, rotated right */}
            <div
              className="absolute top-4 right-2 w-[295px] rotate-3 rounded-2xl overflow-hidden shadow-2xl border border-white/80 float"
              style={{ animationDelay: '0.3s', animationDuration: '4.5s' }}
            >
              <div className="relative">
                <img src={PREVIEW_CARDS[0].img} alt={PREVIEW_CARDS[0].title} className="w-full h-36 object-cover" />
                <span className={`absolute top-3 left-3 ${PREVIEW_CARDS[0].badgeClass} text-white text-[11px] font-bold px-2.5 py-1 rounded-full`}>
                  {PREVIEW_CARDS[0].badge}
                </span>
              </div>
              <div className="bg-white p-4">
                <p className="font-bold text-gray-900 text-sm truncate">{PREVIEW_CARDS[0].title}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 mb-3">
                  <MapPin className="h-3 w-3" />{PREVIEW_CARDS[0].city}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-indigo-600 text-sm">{PREVIEW_CARDS[0].price}</span>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="flex items-center gap-0.5"><Bed className="h-3 w-3" />{PREVIEW_CARDS[0].beds}</span>
                    <span className="flex items-center gap-0.5"><Bath className="h-3 w-3" />{PREVIEW_CARDS[0].baths}</span>
                    <span className="flex items-center gap-0.5"><Maximize2 className="h-3 w-3" />{PREVIEW_CARDS[0].area}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 — front card, rotated left, lower */}
            <div
              className="absolute bottom-10 left-2 w-[310px] -rotate-2 rounded-2xl overflow-hidden shadow-2xl border border-white/80 float"
              style={{ animationDelay: '1.2s', animationDuration: '5s' }}
            >
              <div className="relative">
                <img src={PREVIEW_CARDS[1].img} alt={PREVIEW_CARDS[1].title} className="w-full h-40 object-cover" />
                <span className={`absolute top-3 left-3 ${PREVIEW_CARDS[1].badgeClass} text-white text-[11px] font-bold px-2.5 py-1 rounded-full`}>
                  {PREVIEW_CARDS[1].badge}
                </span>
                <div className="absolute bottom-3 right-3 bg-white/90 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1 shadow">
                  <Star className="h-3 w-3 text-yellow-400 fill-yellow-400" />
                  <span className="text-xs font-bold text-gray-800">{PREVIEW_CARDS[1].rating}</span>
                </div>
              </div>
              <div className="bg-white p-4">
                <p className="font-bold text-gray-900 text-sm truncate">{PREVIEW_CARDS[1].title}</p>
                <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 mb-3">
                  <MapPin className="h-3 w-3" />{PREVIEW_CARDS[1].city}
                </p>
                <div className="flex items-center justify-between">
                  <span className="font-extrabold text-indigo-600 text-sm">{PREVIEW_CARDS[1].price}</span>
                  <div className="flex items-center gap-2 text-xs text-gray-400">
                    <span className="flex items-center gap-0.5"><Bed className="h-3 w-3" />{PREVIEW_CARDS[1].beds}</span>
                    <span className="flex items-center gap-0.5"><Bath className="h-3 w-3" />{PREVIEW_CARDS[1].baths}</span>
                    <span className="flex items-center gap-0.5"><Maximize2 className="h-3 w-3" />{PREVIEW_CARDS[1].area}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge: Verified */}
            <div
              className="absolute top-[42%] right-0 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-gray-100 float"
              style={{ animationDelay: '0.8s', animationDuration: '3.8s' }}
            >
              <div className="w-9 h-9 rounded-xl logo-gradient logo-glow flex items-center justify-center shrink-0">
                <Shield className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">Verified Listings</p>
                <p className="text-[10px] text-gray-500">100% Authenticated</p>
              </div>
            </div>

            {/* Floating badge: Active listings */}
            <div
              className="absolute top-[30%] left-6 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-gray-100 float"
              style={{ animationDelay: '2s', animationDuration: '4.2s' }}
            >
              <div className="w-9 h-9 rounded-xl bg-emerald-500 flex items-center justify-center shrink-0 shadow">
                <CheckCircle className="h-4 w-4 text-white" />
              </div>
              <div>
                <p className="text-xs font-bold text-gray-900">500+ Properties</p>
                <p className="text-[10px] text-gray-500">Active right now</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
