'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Building2, Mail, Lock, Eye, EyeOff, User, Phone,
  ArrowRight, CheckCircle2, KeyRound, Users,
} from 'lucide-react';
import { signIn } from 'next-auth/react';

const ROLES = [
  {
    key: 'Tenant',
    label: 'Tenant',
    icon: User,
    desc: 'Browse & rent properties',
    color: 'purple',
  },
  {
    key: 'Owner',
    label: 'Property Owner',
    icon: KeyRound,
    desc: 'List & manage your properties',
    color: 'orange',
  },
];

const COLOR = {
  purple: { ring: 'focus:ring-purple-500', selected: 'border-purple-500 bg-purple-50 text-purple-700', icon: 'text-purple-600', btn: 'bg-purple-600 hover:bg-purple-700' },
  orange: { ring: 'focus:ring-orange-500', selected: 'border-orange-500 bg-orange-50 text-orange-700', icon: 'text-orange-500', btn: 'bg-orange-500 hover:bg-orange-600' },
  green:  { ring: 'focus:ring-green-500',  selected: 'border-green-500 bg-green-50 text-green-700',   icon: 'text-green-600', btn: 'bg-green-600 hover:bg-green-700' },
};

export default function RegisterPage() {
  const router = useRouter();
  const [selectedRole, setSelectedRole] = useState('Tenant');
  const [showPw, setShowPw] = useState(false);
  const [showCp, setShowCp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({
    first_name: '', last_name: '', email: '',
    phone_number: '', password: '', confirm_password: '',
  });

  const role = ROLES.find(r => r.key === selectedRole);
  const s = COLOR[role.color];

  function pwStrength(pw) {
    let score = 0;
    if (pw.length >= 8)  score++;
    if (pw.length >= 12) score++;
    if (/[A-Z]/.test(pw)) score++;
    if (/[0-9]/.test(pw)) score++;
    if (/[^A-Za-z0-9]/.test(pw)) score++;
    return score;
  }
  const strength = pwStrength(form.password);
  const strengthLabel = ['', 'Very Weak', 'Weak', 'Fair', 'Strong', 'Very Strong'][strength];
  const strengthColor = ['', 'bg-red-500', 'bg-orange-400', 'bg-yellow-400', 'bg-blue-500', 'bg-green-500'][strength];

  function handleChange(e) {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
    setErrors(p => ({ ...p, [e.target.name]: '', general: '' }));
  }

  function validate() {
    const errs = {};
    if (!form.first_name.trim())  errs.first_name = 'Required.';
    if (!form.last_name.trim())   errs.last_name  = 'Required.';
    if (!form.email.trim())       errs.email      = 'Required.';
    if (!form.password)           errs.password   = 'Required.';
    if (form.password.length < 8) errs.password   = 'Must be at least 8 characters.';
    if (form.password !== form.confirm_password) errs.confirm_password = 'Passwords do not match.';
    return errs;
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    setErrors({});
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, role: selectedRole }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Registration failed.');
      setSuccess(true);
    } catch (err) {
      setErrors({ general: err.message });
    } finally {
      setLoading(false);
    }
  }

  if (success) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4" style={{background:'radial-gradient(ellipse at 30% 30%, rgba(34,197,94,0.08) 0%, transparent 50%), #f8fafc'}}>
        <div className="w-full max-w-md text-center">
          <div className="glow-corner bg-white/90 rounded-2xl shadow-xl border border-white/60 p-10" style={{backdropFilter:'blur(8px)'}}>
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4 pulse-glow" style={{'--tw-shadow-color':'rgba(34,197,94,0.4)'}}>
              <CheckCircle2 className="h-8 w-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Account Created!</h2>
            <p className="text-gray-500 mb-1 text-sm">
              Welcome to EstateFlow, <strong>{form.first_name}</strong>!
            </p>
            <p className="text-gray-400 text-xs mb-6">
              You registered as a <strong>{selectedRole}</strong>.
            </p>
            <Link href={`/auth/login?portal=${selectedRole.toLowerCase()}`}
              className="btn-shimmer w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold py-3 px-4 rounded-xl transition-all shadow-lg">
              Sign In Now <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 relative overflow-hidden" style={{background:'radial-gradient(ellipse at 20% 20%, rgba(99,102,241,0.08) 0%, transparent 50%), radial-gradient(ellipse at 80% 80%, rgba(236,72,153,0.06) 0%, transparent 50%), #f8fafc'}}>
      <div className="absolute top-16 right-12 w-56 h-56 rounded-full opacity-20 float" style={{background:'radial-gradient(circle, #818cf8, transparent)', filter:'blur(40px)', animationDelay:'0.5s'}} />
      <div className="absolute bottom-16 left-12 w-44 h-44 rounded-full opacity-15 float" style={{background:'radial-gradient(circle, #f472b6, transparent)', filter:'blur(40px)', animationDelay:'2s'}} />
      <div className="w-full max-w-lg relative z-10">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2.5 group">
            <div className="logo-gradient logo-glow p-2 rounded-xl transition-shadow duration-300">
              <Building2 className="h-7 w-7 text-white" />
            </div>
            <span className="text-2xl font-bold gradient-text">EstateFlow</span>
          </Link>
          <h1 className="mt-4 text-2xl font-bold text-gray-900">Create your account</h1>
          <p className="text-gray-500 text-sm mt-1">Join EstateFlow as a tenant or property owner.</p>
        </div>

        <div className="glow-corner noise bg-white/90 rounded-2xl shadow-xl border border-white/60 p-8" style={{backdropFilter:'blur(8px)'}}>
          {/* Role selector */}
          <div className="mb-6">
            <p className="text-sm font-semibold text-gray-700 mb-2">I am a…</p>
            <div className="grid grid-cols-2 gap-2">
              {ROLES.map(r => {
                const Icon = r.icon;
                const sc = COLOR[r.color];
                const active = selectedRole === r.key;
                return (
                  <button key={r.key} type="button" onClick={() => setSelectedRole(r.key)}
                    className={`flex flex-col items-center gap-1.5 p-3 rounded-xl border-2 text-xs font-semibold transition-all ${
                      active ? sc.selected + ' border-2' : 'border-gray-200 text-gray-500 hover:border-gray-300'
                    }`}>
                    <Icon className={`h-5 w-5 ${active ? sc.icon : 'text-gray-400'}`} />
                    {r.label}
                    <span className="text-[10px] font-normal text-gray-400 text-center leading-tight">{r.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {errors.general && (
            <div className="mb-4 px-4 py-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">
              {errors.general}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">First Name *</label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                  <input type="text" name="first_name" required value={form.first_name} onChange={handleChange}
                    className={`w-full pl-8 pr-3 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 ${s.ring} focus:border-transparent transition-all ${errors.first_name ? 'border-red-400' : 'border-gray-300'}`}
                    placeholder="John" />
                </div>
                {errors.first_name && <p className="mt-0.5 text-xs text-red-600">{errors.first_name}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Last Name *</label>
                <input type="text" name="last_name" required value={form.last_name} onChange={handleChange}
                  className={`w-full px-3 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 ${s.ring} focus:border-transparent transition-all ${errors.last_name ? 'border-red-400' : 'border-gray-300'}`}
                  placeholder="Doe" />
                {errors.last_name && <p className="mt-0.5 text-xs text-red-600">{errors.last_name}</p>}
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Email Address *</label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input type="email" name="email" required value={form.email} onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 ${s.ring} focus:border-transparent transition-all ${errors.email ? 'border-red-400' : 'border-gray-300'}`}
                  placeholder="you@example.com" />
              </div>
              {errors.email && <p className="mt-0.5 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
              <div className="relative">
                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                <input type="tel" name="phone_number" value={form.phone_number} onChange={handleChange}
                  className={`w-full pl-10 pr-4 py-2.5 border border-gray-300 rounded-xl text-sm outline-none focus:ring-2 ${s.ring} focus:border-transparent transition-all`}
                  placeholder="+92 300 1234567" />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Password *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                  <input type={showPw ? 'text' : 'password'} name="password" required value={form.password} onChange={handleChange}
                    className={`input-glow w-full pl-8 pr-8 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 ${s.ring} focus:border-transparent transition-all bg-gray-50/50 ${errors.password ? 'border-red-400' : 'border-gray-200'}`}
                    placeholder="Min. 8 characters" />
                  <button type="button" onClick={() => setShowPw(v => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showPw ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
                {form.password && (
                  <div className="mt-1.5 space-y-1">
                    <div className="flex gap-0.5">
                      {[1,2,3,4,5].map(i => (
                        <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-300 ${i <= strength ? strengthColor : 'bg-gray-200'}`} />
                      ))}
                    </div>
                    <p className={`text-[10px] font-medium ${strength <= 2 ? 'text-red-500' : strength <= 3 ? 'text-yellow-600' : 'text-green-600'}`}>{strengthLabel}</p>
                  </div>
                )}
                {errors.password && <p className="mt-0.5 text-xs text-red-600">{errors.password}</p>}
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">Confirm Password *</label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-gray-400" />
                  <input type={showCp ? 'text' : 'password'} name="confirm_password" required value={form.confirm_password} onChange={handleChange}
                    className={`w-full pl-8 pr-8 py-2.5 border rounded-xl text-sm outline-none focus:ring-2 ${s.ring} focus:border-transparent transition-all ${errors.confirm_password ? 'border-red-400' : 'border-gray-300'}`}
                    placeholder="Repeat password" />
                  <button type="button" onClick={() => setShowCp(v => !v)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                    {showCp ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                  </button>
                </div>
                {errors.confirm_password && <p className="mt-0.5 text-xs text-red-600">{errors.confirm_password}</p>}
              </div>
            </div>

            <div className="flex items-start gap-2 pt-1">
              <input type="checkbox" id="terms" required className="h-4 w-4 mt-0.5 rounded border-gray-300" />
              <label htmlFor="terms" className="text-xs text-gray-600">
                I agree to the{' '}
                <Link href="/terms" className="text-blue-600 hover:underline font-medium">Terms of Service</Link>
                {' '}and{' '}
                <Link href="/privacy" className="text-blue-600 hover:underline font-medium">Privacy Policy</Link>
              </label>
            </div>

            <button type="submit" disabled={loading}
              className={`btn-shimmer w-full ${s.btn} text-white font-semibold py-2.5 px-4 rounded-xl transition-all disabled:opacity-60 flex items-center justify-center gap-2 shadow-lg`}>
              {loading ? (
                <><div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />Creating Account...</>
              ) : (
                <>Create {selectedRole} Account <ArrowRight className="h-4 w-4" /></>
              )}
            </button>
          </form>

          <div className="mt-5 pt-4 border-t border-gray-100">
            <button
              type="button"
              onClick={() => signIn('google', { callbackUrl: `/auth/google-callback?portal=${selectedRole.toLowerCase()}` })}
              className="w-full flex items-center justify-center gap-3 px-4 py-2.5 border border-gray-200 rounded-xl bg-white hover:bg-gray-50 text-sm font-medium text-gray-700 transition-all shadow-sm"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              Sign up as {selectedRole} with Google
            </button>
          </div>

          <div className="gradient-divider mt-5 mb-4" />
          <div className="text-center">
            <p className="text-sm text-gray-600">
              Already have an account?{' '}
              <Link href="/auth/login" className="underline-anim font-semibold gradient-text">Sign in</Link>
            </p>
          </div>
        </div>

        {/* Admin note */}
        <div className="mt-4 flex items-start gap-2 p-3 bg-gray-50 border border-gray-200 rounded-xl">
          <Users className="h-4 w-4 text-gray-400 mt-0.5 shrink-0" />
          <p className="text-xs text-gray-500">
            <strong>Admin accounts</strong> cannot be self-registered and must be created by an existing administrator.
          </p>
        </div>
      </div>
    </div>
  );
}
