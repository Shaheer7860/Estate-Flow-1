'use client';

import { useState, useEffect, Suspense } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { Building2, Eye, EyeOff, LogIn, UserPlus, RefreshCw, CheckCircle2 } from 'lucide-react';
import { setSession, getSession } from '@/lib/session';
import { signIn } from 'next-auth/react';

function SignInContent() {
  const router       = useRouter();
  const searchParams = useSearchParams();
  const [tab, setTab]         = useState(searchParams.get('tab') === 'register' ? 'register' : 'signin');
  const redirectTo = searchParams.get('redirect') || '/properties';
  const [form, setForm]       = useState({ first_name: '', last_name: '', email: '', password: '', confirm: '' });
  const [showPw, setShowPw]   = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError]     = useState('');
  const [done, setDone]       = useState(false);

  useEffect(() => {
    if (getSession()?.id) router.replace(redirectTo);
  }, [router, redirectTo]);

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');

    if (tab === 'register' && form.password !== form.confirm) {
      setError('Passwords do not match.'); return;
    }

    setLoading(true);
    try {
      const endpoint = tab === 'register' ? '/api/auth/user-register' : '/api/auth/user-login';
      const body     = tab === 'register'
        ? { first_name: form.first_name, last_name: form.last_name, email: form.email, password: form.password }
        : { email: form.email, password: form.password };

      const res  = await fetch(endpoint, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');

      setSession(data);
      setDone(true);
      setTimeout(() => router.push(redirectTo), 1200);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-950 dark:to-gray-900">
        <div className="text-center">
          <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CheckCircle2 className="h-8 w-8 text-green-600" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">You&apos;re in!</h2>
          <p className="text-gray-500 mt-1 text-sm">Redirecting to properties…</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950">
      {/* Top bar */}
      <div className="px-6 py-4 flex items-center justify-between max-w-7xl mx-auto w-full">
        <Link href="/" className="flex items-center gap-2">
          <div className="logo-gradient logo-glow p-1.5 rounded-lg">
            <Building2 className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl gradient-text">EstateFlow</span>
        </Link>
        <Link href="/properties" className="text-sm text-gray-500 dark:text-gray-400 hover:text-blue-600 transition-colors">
          Browse Properties →
        </Link>
      </div>

      {/* Card */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700 overflow-hidden">

            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-8 py-7 text-center">
              <h1 className="text-2xl font-bold text-white mb-1">
                {tab === 'signin' ? 'Welcome back' : 'Create your account'}
              </h1>
              <p className="text-blue-200 text-sm">
                {tab === 'signin'
                  ? 'Sign in to continue browsing and chatting with owners'
                  : 'Join EstateFlow to save properties and message owners'}
              </p>
            </div>

            {/* Tabs */}
            <div className="flex border-b border-gray-100 dark:border-gray-700">
              {[
                { key: 'signin',   label: 'Sign In',  icon: LogIn },
                { key: 'register', label: 'Register', icon: UserPlus },
              ].map(({ key, label, icon: Icon }) => (
                <button key={key} onClick={() => { setTab(key); setError(''); }}
                  className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-sm font-semibold transition-colors border-b-2 ${
                    tab === key
                      ? 'border-blue-600 text-blue-600 bg-blue-50/50 dark:bg-blue-950/30'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}>
                  <Icon className="h-4 w-4" />
                  {label}
                </button>
              ))}
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="px-8 py-6 space-y-4">
              {error && (
                <div className="px-4 py-3 bg-red-50 border border-red-200 rounded-xl text-sm text-red-600 flex items-start gap-2">
                  <span className="mt-0.5 shrink-0">⚠</span>
                  <span>{error}</span>
                </div>
              )}

              {tab === 'register' && (
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">First Name *</label>
                    <input name="first_name" value={form.first_name} onChange={handleChange}
                      placeholder="John" required
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white dark:bg-gray-700 dark:text-white dark:placeholder-gray-400" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">Last Name</label>
                    <input name="last_name" value={form.last_name} onChange={handleChange}
                      placeholder="Doe"
                      className="w-full px-3.5 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white dark:bg-gray-700 dark:text-white dark:placeholder-gray-400" />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">Email Address *</label>
                <input name="email" type="email" value={form.email} onChange={handleChange}
                  placeholder="you@example.com" required autoComplete="email"
                  className="w-full px-3.5 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white dark:bg-gray-700 dark:text-white dark:placeholder-gray-400" />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">Password *</label>
                <div className="relative">
                  <input name="password" type={showPw ? 'text' : 'password'} value={form.password} onChange={handleChange}
                    placeholder={tab === 'register' ? 'At least 6 characters' : '••••••••'}
                    required autoComplete={tab === 'signin' ? 'current-password' : 'new-password'}
                    className="w-full px-3.5 py-2.5 pr-11 text-sm border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white dark:bg-gray-700 dark:text-white dark:placeholder-gray-400" />
                  <button type="button" tabIndex={-1} onClick={() => setShowPw(v => !v)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              {tab === 'register' && (
                <div>
                  <label className="block text-xs font-medium text-gray-600 dark:text-gray-300 mb-1.5">Confirm Password *</label>
                  <input name="confirm" type={showPw ? 'text' : 'password'} value={form.confirm} onChange={handleChange}
                    placeholder="Repeat password" required autoComplete="new-password"
                    className="w-full px-3.5 py-2.5 text-sm border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all bg-white dark:bg-gray-700 dark:text-white dark:placeholder-gray-400" />
                </div>
              )}

              <button type="submit" disabled={loading}
                className="w-full py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white font-semibold rounded-xl transition-colors flex items-center justify-center gap-2 text-sm mt-2">
                {loading
                  ? <><RefreshCw className="h-4 w-4 animate-spin" /> Please wait…</>
                  : tab === 'signin'
                    ? <><LogIn className="h-4 w-4" /> Sign In</>
                    : <><UserPlus className="h-4 w-4" /> Create Account</>}
              </button>

              <p className="text-center text-sm text-gray-500 dark:text-gray-400">
                {tab === 'signin' ? (
                  <>No account?{' '}
                    <button type="button" onClick={() => { setTab('register'); setError(''); }}
                      className="text-blue-600 font-medium hover:underline">Create one free</button>
                  </>
                ) : (
                  <>Already registered?{' '}
                    <button type="button" onClick={() => { setTab('signin'); setError(''); }}
                      className="text-blue-600 font-medium hover:underline">Sign in</button>
                  </>
                )}
              </p>

              <div className="relative my-1">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200 dark:border-gray-600" />
                </div>
                <div className="relative flex justify-center">
                  <span className="px-3 bg-white dark:bg-gray-800 text-xs text-gray-400">or</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => signIn('google', { callbackUrl: `/auth/google-callback?portal=user&redirect=${encodeURIComponent(redirectTo)}` })}
                className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-200 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-sm font-medium text-gray-700 dark:text-gray-200 transition-all shadow-sm"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                Continue with Google
              </button>
            </form>

            {/* Footer — portal hint */}
            <div className="px-8 py-4 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-700 text-center">
              <p className="text-xs text-gray-400">
                Staff member?{' '}
                <Link href="/auth/login" className="text-gray-500 hover:text-blue-600 font-medium transition-colors">
                  Access the staff portal →
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function SignInPage() {
  return (
    <Suspense>
      <SignInContent />
    </Suspense>
  );
}
