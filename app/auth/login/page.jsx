'use client';

import { useState, useEffect, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  Building2, Mail, Lock, Eye, EyeOff, ArrowRight,
  ShieldCheck, KeyRound, User,
} from 'lucide-react';
import { setSession, getSession, getRedirectPath } from '@/lib/session';
import { signIn } from 'next-auth/react';

const PORTALS = [
  {
    key: 'admin',
    label: 'Admin',
    icon: ShieldCheck,
    accent: 'blue',
    desc: 'System administration & property management',
    demo: { email: 'admin@estateflow.com', password: 'admin123' },
  },
  {
    key: 'owner',
    label: 'Owner',
    icon: KeyRound,
    accent: 'orange',
    desc: 'Submit & track your property listings',
  },
  {
    key: 'tenant',
    label: 'Tenant',
    icon: User,
    accent: 'purple',
    desc: 'View your lease, payments & requests',
  },
];

const ACCENT_STYLES = {
  blue:   { tab: 'border-blue-600 text-blue-700 bg-blue-50',     btn: 'bg-blue-600 hover:bg-blue-700',     ring: 'focus:ring-blue-500',  icon: 'text-blue-600',  badge: 'bg-blue-100 text-blue-700',  glow: 'input-glow-blue'   },
  green:  { tab: 'border-green-600 text-green-700 bg-green-50',   btn: 'bg-green-600 hover:bg-green-700',   ring: 'focus:ring-green-500', icon: 'text-green-600', badge: 'bg-green-100 text-green-700', glow: 'input-glow-blue'   },
  orange: { tab: 'border-orange-500 text-orange-700 bg-orange-50', btn: 'bg-orange-500 hover:bg-orange-600', ring: 'focus:ring-orange-500', icon: 'text-orange-500', badge: 'bg-orange-100 text-orange-700', glow: 'input-glow-orange' },
  purple: { tab: 'border-purple-600 text-purple-700 bg-purple-50', btn: 'bg-purple-600 hover:bg-purple-700', ring: 'focus:ring-purple-500', icon: 'text-purple-600', badge: 'bg-purple-100 text-purple-700', glow: 'input-glow-purple' },
};

function LoginContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPortal = searchParams.get('portal') || 'admin';
  const [activePortal, setActivePortal] = useState(
    PORTALS.find(p => p.key === initialPortal) ? initialPortal : 'admin'
  );
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(searchParams.get('error') || '');

  // Redirect if already logged in
  useEffect(() => {
    const session = getSession();
    if (session?.role) router.replace(getRedirectPath(session.role));
  }, [router]);

  function fillDemo() {
    const portal = PORTALS.find(p => p.key === activePortal);
    if (portal?.demo) setForm({ email: portal.demo.email, password: portal.demo.password });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, portal: activePortal }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Login failed.');
      setSession(data.user);
      router.push(getRedirectPath(data.user.role));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  const portal = PORTALS.find(p => p.key === activePortal);
  const s = ACCENT_STYLES[portal.accent];
  const PortalIcon = portal.icon;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden bg-[#f8fafc] dark:bg-gray-950" style={{backgroundImage:'radial-gradient(ellipse at 20% 20%, rgba(99,102,241,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(236,72,153,0.06) 0%, transparent 50%)'}}>
      {/* Floating orbs */}
      <div className="absolute top-20 left-10 w-64 h-64 rounded-full opacity-20 float" style={{background:'radial-gradient(circle, #818cf8, transparent)', filter:'blur(40px)', animationDelay:'0s'}} />
      <div className="absolute bottom-20 right-10 w-48 h-48 rounded-full opacity-15 float" style={{background:'radial-gradient(circle, #f472b6, transparent)', filter:'blur(40px)', animationDelay:'1.5s'}} />
      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="logo-gradient logo-glow p-2 rounded-xl transition-shadow duration-300">
              <Building2 className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">EstateFlow</span>
          </Link>
          <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">Sign in to your portal</p>
        </div>

        {/* Portal tabs */}
        <div className="grid grid-cols-3 gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl mb-6">
          {PORTALS.map(p => {
            const Icon = p.icon;
            const active = activePortal === p.key;
            return (
              <button
                key={p.key}
                onClick={() => { setActivePortal(p.key); setError(''); }}
                className={`flex flex-col items-center gap-1 py-2.5 px-1 rounded-lg text-xs font-semibold transition-all ${
                  active ? `bg-white dark:bg-gray-700 shadow-sm ${ACCENT_STYLES[p.accent].icon}` : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-300'
                }`}
              >
                <Icon className="h-4 w-4" />
                {p.label}
              </button>
            );
          })}
        </div>

        {/* Card */}
        <div className="glow-corner noise bg-white/90 dark:bg-gray-900/95 rounded-2xl shadow-xl border border-white/60 dark:border-gray-700 p-8" style={{backdropFilter:'blur(8px)'}}>
          {/* Portal identity */}
          <div className="flex items-center gap-3 mb-6 pb-5 border-b border-gray-100 dark:border-gray-700">
            <div className={`p-2.5 rounded-xl ${s.badge}`}>
              <PortalIcon className={`h-5 w-5 ${s.icon}`} />
            </div>
            <div>
              <h2 className="text-base font-bold text-gray-900 dark:text-white">{portal.label} Portal</h2>
              <p className="text-xs text-gray-500 dark:text-gray-400">{portal.desc}</p>
            </div>
          </div>

          {error && (
            <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors ${form.email ? s.icon : 'text-gray-400'}`} />
                <input
                  type="email" required autoComplete="email"
                  value={form.email}
                  onChange={e => { setForm(p => ({ ...p, email: e.target.value })); setError(''); }}
                  className={`${s.glow} w-full pl-10 pr-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 ${s.ring} focus:border-transparent outline-none text-sm transition-all bg-gray-50/50 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400`}
                  placeholder="you@example.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className={`absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 transition-colors ${form.password ? s.icon : 'text-gray-400'}`} />
                <input
                  type={showPw ? 'text' : 'password'} required autoComplete="current-password"
                  value={form.password}
                  onChange={e => { setForm(p => ({ ...p, password: e.target.value })); setError(''); }}
                  className={`${s.glow} w-full pl-10 pr-11 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl focus:ring-2 ${s.ring} focus:border-transparent outline-none text-sm transition-all bg-gray-50/50 dark:bg-gray-800 dark:text-white dark:placeholder-gray-400`}
                  placeholder="Enter your password"
                />
                <button type="button" onClick={() => setShowPw(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading}
              className={`btn-shimmer w-full ${s.btn} text-white font-semibold py-2.5 px-4 rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg`}>
              {loading ? (
                <><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Signing in...</>
              ) : (
                <>Sign In <ArrowRight className="h-4 w-4" /></>
              )}
            </button>
          </form>

          {/* Google Sign-In — Owner & Tenant only */}
          {activePortal !== 'admin' && (
            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700">
              <button
                type="button"
                onClick={() => signIn('google', { callbackUrl: `/auth/google-callback?portal=${activePortal}` })}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-sm font-medium text-gray-700 dark:text-gray-200 transition-all shadow-sm"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>
            </div>
          )}

          {/* Demo credentials */}
          {portal.demo && (
            <div className="mt-5 pt-4 border-t border-gray-100 dark:border-gray-700">
              <button onClick={fillDemo}
                className="w-full text-xs text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 flex items-center justify-center gap-1.5 py-1">
                <span className={`font-semibold ${s.icon}`}>Demo:</span>
                {portal.demo.email} &nbsp;/&nbsp; {portal.demo.password}
                <span className="ml-auto text-blue-500 font-medium">Auto-fill →</span>
              </button>
            </div>
          )}
        </div>

        {/* Register link */}
        <p className="text-center text-sm text-gray-600 dark:text-gray-400 mt-6">
          Don&apos;t have an account?{' '}
          <Link href="/auth/register" className="underline-anim font-semibold gradient-text">
            Create one here
          </Link>
        </p>
        <p className="text-center text-sm text-gray-400 dark:text-gray-500 mt-2">
          <Link href="/" className="underline-anim hover:text-gray-600">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-8 w-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    }>
      <LoginContent />
    </Suspense>
  );
}
