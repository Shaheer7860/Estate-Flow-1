'use client';

import { useState, useEffect } from 'react';
import { DollarSign, Send, CheckCircle2, Lock } from 'lucide-react';
import { getSession } from '@/lib/session';

export default function OfferForm({ propertyId, askingPrice }) {
  const [session,   setSession]   = useState(null);
  const [formData,  setFormData]  = useState({ offer_amount: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [success,   setSuccess]   = useState(false);
  const [error,     setError]     = useState('');

  useEffect(() => {
    const s = getSession();
    if (s?.id) setSession(s);
  }, []);

  function handleChange(e) {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  }

  async function handleSubmit(e) {
    e.preventDefault();
    if (!formData.offer_amount || parseFloat(formData.offer_amount) <= 0) {
      setError('Please enter a valid offer amount.'); return;
    }
    setIsLoading(true);
    setError('');
    try {
      const res = await fetch('/api/offers', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          property_id:  propertyId,
          buyer_id:     session.id,
          buyer_name:   `${session.first_name ?? ''} ${session.last_name ?? ''}`.trim(),
          buyer_email:  session.email,
          offer_amount: formData.offer_amount,
          message:      formData.message,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit offer.');
      setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  }

  if (success) {
    return (
      <div className="text-center py-6">
        <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
          <CheckCircle2 className="h-7 w-7 text-green-600" />
        </div>
        <h4 className="font-semibold text-gray-900 mb-1">Offer Submitted!</h4>
        <p className="text-sm text-gray-500">The owner will review and get back to you.</p>
        <button onClick={() => setSuccess(false)} className="mt-4 text-sm text-blue-600 hover:underline">
          Submit another offer
        </button>
      </div>
    );
  }

  /* ── Not signed in ── */
  if (!session) {
    return (
      <div className="rounded-xl border border-dashed border-gray-300 bg-gray-50 px-5 py-6 text-center space-y-2">
        <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mx-auto">
          <Lock className="h-5 w-5 text-gray-400" />
        </div>
        <p className="text-sm font-medium text-gray-700">Sign in to make an offer</p>
        <p className="text-xs text-gray-400">Create a free account to submit and track your offers.</p>
      </div>
    );
  }

  /* ── Signed in ── */
  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      {askingPrice && (
        <div className="flex items-center gap-2 p-3 bg-blue-50 border border-blue-100 rounded-lg text-sm text-blue-700">
          <DollarSign className="h-4 w-4 shrink-0" />
          Asking Price: <span className="font-bold ml-1">{askingPrice}</span>
        </div>
      )}

      {error && (
        <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>
      )}

      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-500 pointer-events-none">PKR</span>
        <input type="number" name="offer_amount" value={formData.offer_amount} onChange={handleChange}
          placeholder="Your Offer Amount *" required min="1"
          className="w-full pl-14 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none text-gray-900 placeholder-gray-400" />
      </div>
      <textarea name="message" value={formData.message} onChange={handleChange}
        rows={3} placeholder="Additional message (optional)"
        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-600 focus:border-transparent outline-none resize-none text-gray-900 placeholder-gray-400" />
      <button type="submit" disabled={isLoading}
        className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-70 text-white font-semibold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
        {isLoading
          ? <div className="h-4 w-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
          : <Send className="h-5 w-5" />}
        {isLoading ? 'Submitting…' : 'Submit Offer'}
      </button>
    </form>
  );
}
