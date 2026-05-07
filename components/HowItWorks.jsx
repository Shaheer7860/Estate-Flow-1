import { Search, MessageSquare, FileCheck, ArrowRight } from 'lucide-react';
import Link from 'next/link';

const STEPS = [
  {
    num: '01',
    icon: Search,
    title: 'Search & Discover',
    desc: 'Browse thousands of verified listings across Pakistan. Filter by city, property type, price range, and more to find exactly what you need.',
    gradient: 'from-blue-500 to-indigo-600',
    glow: 'shadow-blue-500/30',
    dot: 'bg-blue-500',
  },
  {
    num: '02',
    icon: MessageSquare,
    title: 'Connect with Owners',
    desc: 'Chat directly with property owners or submit a formal enquiry. No middlemen — clear, transparent communication every step of the way.',
    gradient: 'from-violet-500 to-purple-600',
    glow: 'shadow-violet-500/30',
    dot: 'bg-violet-500',
  },
  {
    num: '03',
    icon: FileCheck,
    title: 'Sign & Move In',
    desc: 'Sign your lease digitally through the portal, manage your payments online, and settle into your new home with zero hassle.',
    gradient: 'from-emerald-500 to-teal-600',
    glow: 'shadow-emerald-500/30',
    dot: 'bg-emerald-500',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-24 bg-gray-950 relative overflow-hidden">
      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{ backgroundImage: 'radial-gradient(circle, #8b5cf6 1px, transparent 1px)', backgroundSize: '38px 38px' }}
      />
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[280px] rounded-full bg-gradient-to-r from-blue-700/20 via-violet-700/25 to-pink-700/15 blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-violet-400 font-semibold text-xs uppercase tracking-widest mb-3">Simple Process</p>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4">
            How <span className="gradient-text">EstateFlow</span> Works
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto text-sm leading-relaxed">
            From your first search to handing over the keys — we make the entire property journey simple, fast, and stress-free.
          </p>
        </div>

        {/* Steps grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">

          {/* Desktop connector line */}
          <div className="hidden md:block absolute top-[52px] left-[calc(16.67%+24px)] right-[calc(16.67%+24px)] h-px z-0">
            <div className="w-full h-full bg-gradient-to-r from-blue-500/50 via-violet-500/50 to-emerald-500/50" />
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-violet-500/20 to-emerald-500/20 blur-sm" />
          </div>

          {STEPS.map(({ num, icon: Icon, title, desc, gradient, glow, dot }, i) => (
            <div key={num} className="flex flex-col items-center text-center group">

              {/* Icon circle */}
              <div className={`relative z-10 w-[104px] h-[104px] rounded-3xl bg-gradient-to-br ${gradient} flex flex-col items-center justify-center mb-8 shadow-2xl ${glow} group-hover:scale-105 transition-transform duration-300`}>
                <Icon className="h-9 w-9 text-white mb-1" />
                <span className="text-white/60 text-[10px] font-bold tracking-widest">{num}</span>
                {/* Dot connector */}
                <span className={`absolute -bottom-[30px] left-1/2 -translate-x-1/2 w-3 h-3 rounded-full ${dot} border-2 border-gray-950 hidden md:block`} />
              </div>

              {/* Card */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full hover:border-gray-700 hover:-translate-y-1 transition-all duration-300 hover:shadow-2xl">
                <h3 className="text-lg font-bold text-white mb-3">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>

              {/* Arrow between cards (mobile) */}
              {i < STEPS.length - 1 && (
                <div className="flex md:hidden my-4 text-gray-700">
                  <ArrowRight className="h-5 w-5 rotate-90" />
                </div>
              )}
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center mt-14">
          <Link
            href="/properties"
            className="inline-flex items-center gap-2 btn-shimmer logo-gradient text-white font-semibold px-8 py-3.5 rounded-xl shadow-xl hover:opacity-90 transition-opacity"
          >
            Start Exploring Properties
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

      </div>
    </section>
  );
}
