'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Search, MapPin, Home, TrendingUp, Bed, Bath, Maximize2,
  Star, Shield, CheckCircle, X, ArrowRight, ChevronDown,
  Building2, ShieldCheck, HeadphonesIcon, FileCheck, MessageSquare,
} from 'lucide-react';

const CITIES = ['Karachi', 'Lahore', 'Islamabad', 'Rawalpindi'];

const STATS = [
  { label: 'Properties', value: '500+' },
  { label: 'Owners', value: '50+' },
  { label: 'Cities', value: '20+' },
  { label: 'Clients', value: '1K+' },
];

const HOW_STEPS = [
  {
    num: '01', icon: Search, title: 'Search & Discover',
    desc: 'Browse thousands of verified listings across Pakistan. Filter by city, type, and price to find exactly what you need.',
    gradient: 'from-blue-500 to-indigo-600',
  },
  {
    num: '02', icon: MessageSquare, title: 'Connect with Owners',
    desc: 'Chat directly with verified property owners. No middlemen — clear, transparent communication from the start.',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    num: '03', icon: FileCheck, title: 'Sign & Move In',
    desc: 'Sign your lease digitally through the portal, manage payments online, and settle into your new home with zero hassle.',
    gradient: 'from-emerald-500 to-teal-600',
  },
];

const WHY_CHOOSE = [
  { icon: Building2,      title: 'Verified Listings',  desc: 'Every property is verified by our team before going live.', color: 'text-blue-600',    bg: 'bg-blue-50' },
  { icon: ShieldCheck,    title: 'Secure & Trusted',   desc: 'Your data and transactions are always protected.',          color: 'text-violet-600', bg: 'bg-violet-50' },
  { icon: HeadphonesIcon, title: 'Dedicated Support',  desc: 'Our team is available from browsing to closing.',           color: 'text-emerald-600', bg: 'bg-emerald-50' },
];

const SECTION_LABELS = ['Home', 'Properties', 'How It Works', 'Why Us'];

export default function LandingCinematic({ properties = [] }) {
  const [active, setActive]   = useState(0);
  const [city, setCity]       = useState('');
  const [type, setType]       = useState('');
  const containerRef          = useRef(null);
  const sectionRefs           = useRef([]);
  const timerRef              = useRef(null);
  const router                = useRouter();

  /* ── Track active section by scroll position ── */
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => setActive(Math.round(el.scrollTop / el.clientHeight));
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Auto-advance every 5 s; reset on manual navigation ── */
  const stopTimer  = () => { if (timerRef.current) clearInterval(timerRef.current); };
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setActive(prev => {
        const next = (prev + 1) % SECTION_LABELS.length;
        containerRef.current?.scrollTo({ top: next * containerRef.current.clientHeight, behavior: 'smooth' });
        return next;
      });
    }, 5000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  /* ── Always reveal hero section on mount (section 0 is immediately visible) ── */
  useEffect(() => {
    const timer = setTimeout(() => {
      sectionRefs.current[0]?.querySelectorAll('.reveal')
        .forEach((el, i) => setTimeout(() => el.classList.add('in-view'), i * 60));
    }, 80);
    return () => clearTimeout(timer);
  }, []);

  /* ── Trigger reveal animations via IntersectionObserver ── */
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, i) => {
              setTimeout(() => el.classList.add('in-view'), i * 60);
            });
          }
        });
      },
      { root: container, threshold: 0.25 },
    );
    sectionRefs.current.forEach(s => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  function goTo(i) {
    containerRef.current?.scrollTo({ top: i * containerRef.current.clientHeight, behavior: 'smooth' });
    startTimer();
  }

  function handleSearch(e) {
    e.preventDefault();
    const p = new URLSearchParams();
    if (city.trim()) p.set('city', city.trim());
    if (type) p.set('type', type);
    router.push(`/properties${p.toString() ? '?' + p.toString() : ''}`);
  }

  const SH = 'h-[calc(100vh-4rem)]'; // section height

  return (
    <div
      ref={containerRef}
      onMouseEnter={stopTimer}
      onMouseLeave={startTimer}
      className={`${SH} overflow-y-scroll snap-y snap-mandatory snap-hide-bar`}
    >

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 0 — HERO
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section ref={el => sectionRefs.current[0] = el}
        className={`snap-start ${SH} relative flex items-center overflow-hidden bg-gradient-to-br from-slate-50 via-blue-50/50 to-indigo-50/70`}
      >
        {/* decorative orbs */}
        <div className="absolute -top-20 -right-20 w-[500px] h-[500px] rounded-full bg-gradient-to-br from-indigo-100/70 to-violet-100/50 blur-3xl pointer-events-none" />
        <div className="absolute -bottom-16 -left-16 w-[380px] h-[380px] rounded-full bg-gradient-to-tr from-blue-100/60 to-cyan-100/40 blur-3xl pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.035]" style={{ backgroundImage: 'radial-gradient(circle,#6366f1 1px,transparent 1px)', backgroundSize: '30px 30px' }} />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left */}
            <div>
              <div className="reveal reveal-from-left anim-d1 inline-flex items-center gap-2 bg-indigo-600/10 border border-indigo-200/70 text-indigo-700 text-xs font-semibold px-4 py-1.5 rounded-full mb-6 uppercase tracking-wider">
                <TrendingUp className="h-3.5 w-3.5" /> Pakistan's Trusted Property Platform
              </div>
              <h1 className="reveal reveal-up anim-d2 text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-[1.1] mb-5">
                Find Your{' '}<span className="gradient-text">Dream Property</span><br />in Pakistan
              </h1>
              <p className="reveal reveal-up anim-d3 text-lg text-gray-500 mb-8 leading-relaxed max-w-lg">
                Browse verified listings from trusted owners across Karachi, Lahore, Islamabad and more — all in one place.
              </p>

              {/* Search */}
              <form onSubmit={handleSearch} className="reveal reveal-up anim-d4 bg-white rounded-2xl p-2 shadow-xl shadow-indigo-100/60 border border-gray-100 flex flex-col sm:flex-row gap-2 mb-5">
                <div className="flex-1 flex items-center gap-2 px-4 py-2.5">
                  <MapPin className="h-4 w-4 text-gray-400 shrink-0" />
                  <input value={city} onChange={e => setCity(e.target.value)} type="text" placeholder="City or area..."
                    className="w-full text-gray-900 placeholder-gray-400 outline-none text-sm" />
                  {city && <button type="button" onClick={() => setCity('')} className="text-gray-300 hover:text-gray-500"><X className="h-3.5 w-3.5" /></button>}
                </div>
                <div className="flex items-center gap-2 px-4 py-2.5 sm:border-l border-gray-100">
                  <Home className="h-4 w-4 text-gray-400 shrink-0" />
                  <select value={type} onChange={e => setType(e.target.value)} className="text-gray-900 outline-none appearance-none text-sm bg-transparent min-w-[130px]">
                    <option value="">Property Type</option>
                    <option value="apartment">Apartment</option>
                    <option value="house">House</option>
                    <option value="villa">Villa</option>
                    <option value="studio">Studio</option>
                    <option value="penthouse">Penthouse</option>
                  </select>
                </div>
                <button type="submit" className="logo-gradient text-white font-semibold py-3 px-7 rounded-xl text-sm flex items-center gap-2 justify-center hover:opacity-90 transition-opacity shrink-0">
                  <Search className="h-4 w-4" /> Search
                </button>
              </form>

              <div className="reveal reveal-up anim-d5 flex flex-wrap items-center gap-2">
                <span className="text-gray-400 text-xs">Popular:</span>
                {CITIES.map(c => (
                  <Link key={c} href={`/properties?city=${c}`}
                    className="text-gray-600 hover:text-indigo-600 border border-gray-200 hover:border-indigo-300 hover:bg-indigo-50 px-3 py-1 rounded-full text-xs font-medium transition-all">
                    {c}
                  </Link>
                ))}
              </div>
            </div>

            {/* Right — scattered floating property cards */}
            <div className="hidden lg:block" style={{ position: 'relative', width: 460, height: 380 }}>
              <style>{`
                @keyframes floatA {
                  0%,100% { transform: rotate(-16deg) translateY(0px)   scale(0.88); }
                  50%     { transform: rotate(-14deg) translateY(-18px)  scale(0.88); }
                }
                @keyframes floatB {
                  0%,100% { transform: rotate(5deg)  translateY(0px)   scale(1);    }
                  50%     { transform: rotate(6deg)  translateY(-22px)  scale(1);    }
                }
                @keyframes floatC {
                  0%,100% { transform: rotate(18deg) translateY(0px)   scale(0.85); }
                  50%     { transform: rotate(16deg) translateY(-14px)  scale(0.85); }
                }
                .prop-card { transition: transform 0.4s ease, box-shadow 0.4s ease, z-index 0s; }
                .prop-card:hover { transform: rotate(0deg) translateY(-28px) scale(1.07) !important;
                                   animation: none !important; z-index: 20 !important;
                                   box-shadow: 0 32px 80px rgba(99,102,241,0.35), 0 8px 24px rgba(0,0,0,0.15) !important; }
              `}</style>

              {properties.length > 0 ? (
                <>
                  {properties.slice(0, 3).map((p, i) => {
                    const img = p.property_images?.[0]?.image_url;
                    const cfg = [
                      { top: 30,  left: 0,   zIndex: 2, anim: 'floatA 3.4s ease-in-out infinite',        shadow: '0 18px 50px rgba(99,102,241,0.20), 0 4px 14px rgba(0,0,0,0.12)', opacity: 0.82 },
                      { top: 10,  left: 110, zIndex: 4, anim: 'floatB 2.9s ease-in-out 0.6s infinite',   shadow: '0 24px 64px rgba(99,102,241,0.28), 0 6px 18px rgba(0,0,0,0.14)', opacity: 1    },
                      { top: 55,  left: 220, zIndex: 3, anim: 'floatC 3.8s ease-in-out 1.2s infinite',   shadow: '0 16px 44px rgba(99,102,241,0.18), 0 4px 12px rgba(0,0,0,0.10)', opacity: 0.78 },
                    ][i];
                    return (
                      <Link key={p.id} href={`/properties/${p.id}`}
                        className="prop-card group absolute rounded-2xl overflow-hidden"
                        style={{
                          width: 210, top: cfg.top, left: cfg.left,
                          zIndex: cfg.zIndex, opacity: cfg.opacity,
                          animation: cfg.anim, boxShadow: cfg.shadow,
                          background: '#fff', border: '1px solid rgba(99,102,241,0.14)',
                        }}
                      >
                        <div className="relative h-36 bg-gray-100 overflow-hidden">
                          {img
                            ? <img src={img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            : <div className="w-full h-full bg-gradient-to-br from-indigo-100 to-blue-50 flex items-center justify-center">
                                <Building2 className="h-10 w-10 text-indigo-200" />
                              </div>
                          }
                          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                          <span className="absolute top-2 left-2 bg-indigo-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-full tracking-wide">
                            {p.listing_type === 'For_Sale' ? 'For Sale' : 'For Rent'}
                          </span>
                          {i === 1 && (
                            <span className="absolute top-2 right-2 bg-emerald-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full animate-pulse">
                              ★ Featured
                            </span>
                          )}
                        </div>
                        <div className="p-3">
                          <p className="font-bold text-gray-900 text-xs line-clamp-1 mb-0.5">{p.title}</p>
                          <p className="text-sm font-extrabold gradient-text leading-tight">PKR {Number(p.base_price ?? 0).toLocaleString()}</p>
                          <div className="flex items-center gap-1 mt-1 text-gray-400">
                            <MapPin className="h-3 w-3 shrink-0 text-indigo-400" />
                            <span className="text-xs truncate">{p.city}{p.state ? `, ${p.state}` : ''}</span>
                          </div>
                          {(p.bedrooms != null || p.bathrooms != null) && (
                            <div className="flex items-center gap-2 mt-1 text-xs text-gray-400 border-t border-gray-100 pt-1.5">
                              {p.bedrooms  != null && <span className="flex items-center gap-0.5"><Bed  className="h-3 w-3 text-indigo-300" />{p.bedrooms} bd</span>}
                              {p.bathrooms != null && <span className="flex items-center gap-0.5"><Bath className="h-3 w-3 text-indigo-300" />{p.bathrooms} ba</span>}
                            </div>
                          )}
                        </div>
                      </Link>
                    );
                  })}
                </>
              ) : (
                /* Fallback: stat tiles when no properties exist */
                <div className="grid grid-cols-2 gap-4 max-w-xs">
                  {STATS.map(({ label, value }, i) => (
                    <div key={label}
                      className="bg-white rounded-2xl p-5 shadow-lg border border-gray-100 text-center hover:-translate-y-1 transition-transform"
                      style={{ animation: `reveal-scale 0.55s cubic-bezier(0.16,1,0.3,1) ${0.15 + i * 0.08}s both` }}>
                      <div className="text-3xl font-extrabold gradient-text">{value}</div>
                      <div className="text-xs text-gray-400 mt-1">{label}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        </div>

        <button onClick={() => goTo(1)} className="absolute bottom-7 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-400 hover:text-indigo-500 transition-colors group">
          <span className="text-[11px] font-semibold tracking-widest uppercase">Explore</span>
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </button>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 1 — FEATURED PROPERTIES
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section ref={el => sectionRefs.current[1] = el}
        className={`snap-start ${SH} relative flex flex-col justify-center overflow-hidden bg-gray-950 py-10`}
      >
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle,#6366f1 1px,transparent 1px)', backgroundSize: '32px 32px' }} />
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gradient-to-bl from-blue-700/20 to-transparent blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="flex items-end justify-between mb-7">
            <div>
              <p className="reveal reveal-from-right text-blue-400 font-semibold text-xs uppercase tracking-widest mb-2">Latest Listings</p>
              <h2 className="reveal reveal-from-right anim-d1 text-3xl md:text-4xl font-extrabold text-white">
                Featured <span className="gradient-text">Properties</span>
              </h2>
            </div>
            <Link href="/properties" className="reveal reveal-from-left text-sm text-gray-400 hover:text-white flex items-center gap-1 transition-colors">
              View all <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          {properties.length > 0 ? (
            <div className="relative flex items-center justify-center gap-6 flex-wrap lg:flex-nowrap" style={{ minHeight: 320 }}>
              {properties.slice(0, 3).map((p, i) => {
                const img = p.property_images?.[0]?.image_url;
                const style = [
                  { rotate: '-6deg', translateY: '18px', zIndex: 1, scale: '0.88', delay: '0s',    opacity: 0.75 },
                  { rotate: '0deg',  translateY: '0px',  zIndex: 3, scale: '1',    delay: '0.1s',  opacity: 1    },
                  { rotate: '6deg',  translateY: '18px', zIndex: 2, scale: '0.88', delay: '0.05s', opacity: 0.75 },
                ][i];
                const d = ['anim-d1','anim-d2','anim-d3'][i];
                return (
                  <Link key={p.id} href={`/properties/${p.id}`}
                    className={`reveal reveal-up ${d} group shrink-0 rounded-2xl overflow-hidden transition-all duration-500 hover:!rotate-0 hover:!scale-105 hover:!opacity-100 hover:!z-10 hover:-translate-y-3 hover:shadow-2xl hover:shadow-indigo-500/30`}
                    style={{
                      width: 240,
                      transform: `rotate(${style.rotate}) translateY(${style.translateY}) scale(${style.scale})`,
                      zIndex: style.zIndex,
                      opacity: style.opacity,
                      boxShadow: '0 20px 60px rgba(0,0,0,0.5)',
                      animationDelay: style.delay,
                      background: '#111827',
                      border: '1px solid rgba(99,102,241,0.2)',
                    }}
                  >
                    <div className="relative h-44 bg-gray-800 overflow-hidden">
                      {img
                        ? <img src={img} alt={p.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        : <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-indigo-900/40 to-gray-900"><Building2 className="h-10 w-10 text-indigo-700" /></div>
                      }
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 bg-indigo-600/90 backdrop-blur-sm text-white text-[10px] font-bold px-2.5 py-1 rounded-full tracking-wide">
                        {p.listing_type === 'For_Sale' ? 'For Sale' : p.listing_type === 'For_Both' ? 'Buy / Rent' : 'For Rent'}
                      </span>
                      <p className="absolute bottom-3 left-3 right-3 font-extrabold text-white text-base leading-tight drop-shadow-lg">
                        PKR {Number(p.base_price ?? 0).toLocaleString()}
                      </p>
                    </div>
                    <div className="p-4">
                      <p className="font-bold text-white text-sm truncate mb-1">{p.title}</p>
                      <p className="text-xs text-gray-500 flex items-center gap-1 mb-3"><MapPin className="h-3 w-3 text-indigo-400" />{p.city}{p.state ? `, ${p.state}` : ''}</p>
                      <div className="flex items-center gap-3 text-xs text-gray-400">
                        {p.bedrooms  != null && <span className="flex items-center gap-1"><Bed  className="h-3 w-3 text-indigo-400" />{p.bedrooms} Bed</span>}
                        {p.bathrooms != null && <span className="flex items-center gap-1"><Bath className="h-3 w-3 text-indigo-400" />{p.bathrooms} Bath</span>}
                        {p.area_sqft && <span className="flex items-center gap-1"><Maximize2 className="h-3 w-3 text-indigo-400" />{Number(p.area_sqft).toLocaleString()} ft²</span>}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div className="reveal reveal-up text-center py-16 border border-dashed border-gray-800 rounded-2xl">
              <Building2 className="h-10 w-10 text-gray-600 mx-auto mb-3" />
              <p className="text-gray-400 text-sm mb-4">No properties listed yet.</p>
              <Link href="/auth/login?portal=admin" className="inline-flex items-center gap-2 logo-gradient text-white px-5 py-2.5 rounded-xl text-sm font-semibold">
                Add First Property <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          )}
        </div>

        <button onClick={() => goTo(2)} className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-600 hover:text-gray-400 transition-colors">
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </button>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 2 — HOW IT WORKS
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section ref={el => sectionRefs.current[2] = el}
        className={`snap-start ${SH} relative flex flex-col justify-center overflow-hidden bg-gray-900 py-10`}
      >
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle,#8b5cf6 1px,transparent 1px)', backgroundSize: '38px 38px' }} />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-56 rounded-full bg-gradient-to-r from-blue-700/20 via-violet-700/25 to-pink-700/15 blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-11">
            <p className="reveal reveal-up text-violet-400 font-semibold text-xs uppercase tracking-widest mb-2">Simple Process</p>
            <h2 className="reveal reveal-up anim-d1 text-3xl md:text-4xl font-extrabold text-white mb-3">
              How <span className="gradient-text">EstateFlow</span> Works
            </h2>
            <p className="reveal reveal-up anim-d2 text-gray-400 max-w-lg mx-auto text-sm">
              From your first search to handing over the keys — simple, fast, and stress-free.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {HOW_STEPS.map(({ num, icon: Icon, title, desc, gradient }, i) => {
              const d = ['anim-d1','anim-d2','anim-d3'][i];
              return (
                <div key={num} className={`reveal reveal-up ${d} flex flex-col items-center text-center group`}>
                  <div className={`w-20 h-20 rounded-2xl bg-gradient-to-br ${gradient} flex flex-col items-center justify-center mb-5 shadow-xl group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-8 w-8 text-white" />
                  </div>
                  <div className="bg-gray-800 border border-gray-700 rounded-2xl p-5 w-full hover:border-gray-500 hover:-translate-y-1 transition-all duration-300">
                    <span className="text-xs text-gray-500 font-bold tracking-widest block mb-2">{num}</span>
                    <h3 className="text-base font-bold text-white mb-2">{title}</h3>
                    <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <button onClick={() => goTo(3)} className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-600 hover:text-gray-400 transition-colors">
          <ChevronDown className="h-5 w-5 animate-bounce" />
        </button>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SECTION 3 — WHY CHOOSE US + CTA
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <section ref={el => sectionRefs.current[3] = el}
        className={`snap-start ${SH} relative flex flex-col justify-center overflow-hidden bg-slate-50 py-10`}
      >
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full bg-gradient-to-bl from-indigo-100/60 to-transparent blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-gradient-to-tr from-violet-100/40 to-transparent blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="text-center mb-9">
            <p className="reveal reveal-up text-indigo-600 font-semibold text-xs uppercase tracking-widest mb-2">Our Strengths</p>
            <h2 className="reveal reveal-up anim-d1 text-3xl md:text-4xl font-extrabold text-gray-900">
              Why Choose <span className="gradient-text">EstateFlow</span>?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
            {WHY_CHOOSE.map(({ icon: Icon, title, desc, color, bg }, i) => {
              const d = ['anim-d1','anim-d2','anim-d3'][i];
              return (
                <div key={title} className={`reveal reveal-up ${d} bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300`}>
                  <div className={`inline-flex items-center justify-center w-11 h-11 ${bg} rounded-xl mb-4`}>
                    <Icon className={`h-5 w-5 ${color}`} />
                  </div>
                  <h3 className="text-base font-bold text-gray-900 mb-2">{title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
                </div>
              );
            })}
          </div>

          <div className="reveal reveal-up anim-d4 text-center">
            <h3 className="text-xl font-extrabold text-gray-900 mb-5">
              Ready to find your <span className="gradient-text">dream property</span>?
            </h3>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link href="/properties" className="btn-shimmer logo-gradient text-white font-semibold px-8 py-3.5 rounded-xl shadow-xl hover:opacity-90 transition-opacity flex items-center gap-2">
                Browse Properties <ArrowRight className="h-4 w-4" />
              </Link>
              <Link href="/auth/login" className="border border-gray-300 text-gray-700 hover:border-indigo-400 hover:text-indigo-700 font-semibold px-8 py-3.5 rounded-xl transition-all">
                Portal Login
              </Link>
            </div>
          </div>
        </div>

        <button onClick={() => goTo(0)} className="absolute bottom-6 left-1/2 -translate-x-1/2 text-xs text-gray-400 hover:text-indigo-500 transition-colors font-medium tracking-wide">
          ↑ Back to top
        </button>
      </section>

      {/* ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
          SIDE NAVIGATION DOTS
      ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━ */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 flex flex-col gap-3 items-center">
        {SECTION_LABELS.map((label, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            title={label}
            className={`rounded-full transition-all duration-300 ${
              active === i
                ? 'w-2.5 h-7 logo-gradient shadow-lg shadow-indigo-500/40'
                : 'w-2.5 h-2.5 bg-gray-300 hover:bg-indigo-400'
            }`}
          />
        ))}
      </div>

    </div>
  );
}
