'use client';

import { useState, useEffect } from 'react';
import { CreditCard, Plus, Trash2, Shield, Loader2 } from 'lucide-react';
import { getSession } from '@/lib/session';

const providerIcons = {
  Visa: '💳',
  Mastercard: '💳',
  'American Express': '💳',
  PayPal: '🅿️',
  Stripe: '⚡',
};

export default function PaymentMethodsPage() {
  const [methods, setMethods] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [formData, setFormData] = useState({ provider: 'Visa', token_reference: '', card_last_four: '', expiry_date: '' });
  const [error, setError] = useState('');

  const [userId, setUserId] = useState(null);

  useEffect(() => {
    const session = getSession();
    if (session?.id) {
      setUserId(session.id);
      fetchMethods(session.id);
    }
  }, []);

  async function fetchMethods(uid) {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/payment-methods?user_id=${uid}`);
      const data = await res.json();
      setMethods(Array.isArray(data) ? data : []);
    } catch { setMethods([]); }
    finally { setIsLoading(false); }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!formData.token_reference.trim()) { setError('Token reference is required.'); return; }
    setIsSubmitting(true);
    setError('');
    try {
      const res = await fetch('/api/payment-methods', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ user_id: userId, ...formData }),
      });
      if (!res.ok) throw new Error();
      await fetchMethods(userId);
      setShowForm(false);
      setFormData({ provider: 'Visa', token_reference: '', card_last_four: '', expiry_date: '' });
    } catch { setError('Failed to add payment method.'); }
    finally { setIsSubmitting(false); }
  }

  async function handleDelete(id) {
    setDeletingId(id);
    try {
      await fetch(`/api/payment-methods/${id}`, { method: 'DELETE' });
      setMethods(prev => prev.filter(m => m.id !== id));
    } catch {}
    finally { setDeletingId(null); }
  }

  return (
    <div className="space-y-6 max-w-3xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Methods</h1>
          <p className="text-gray-500 mt-1">Manage your saved cards and payment accounts.</p>
        </div>
        <button
          onClick={() => { setShowForm(true); setError(''); }}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium text-sm transition-colors"
        >
          <Plus className="h-4 w-4" /> Add Method
        </button>
      </div>

      {/* Security Note */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl">
        <Shield className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
        <p className="text-sm text-blue-700">Your payment information is encrypted and stored securely. We never store full card numbers.</p>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
          <h3 className="font-bold text-gray-900 mb-4">Add New Payment Method</h3>
          {error && <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{error}</div>}
          <form onSubmit={handleAdd} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Provider *</label>
                <select value={formData.provider} onChange={e => setFormData(p => ({ ...p, provider: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none bg-white text-sm">
                  {['Visa', 'Mastercard', 'American Express', 'PayPal', 'Stripe'].map(p => <option key={p}>{p}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Card Last 4 Digits</label>
                <input
                  type="text" maxLength={4} pattern="\d{4}"
                  value={formData.card_last_four}
                  onChange={e => setFormData(p => ({ ...p, card_last_four: e.target.value.replace(/\D/g, '') }))}
                  placeholder="1234"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Expiry Date</label>
                <input
                  type="text" placeholder="MM/YYYY"
                  value={formData.expiry_date}
                  onChange={e => setFormData(p => ({ ...p, expiry_date: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Token Reference *</label>
                <input
                  type="text" required
                  value={formData.token_reference}
                  onChange={e => setFormData(p => ({ ...p, token_reference: e.target.value }))}
                  placeholder="tok_xxxxxxxxxxxx"
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 outline-none text-sm"
                />
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={isSubmitting}
                className="flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 disabled:opacity-70 text-white rounded-lg font-medium text-sm transition-colors">
                {isSubmitting ? <><Loader2 className="h-4 w-4 animate-spin" /> Saving...</> : 'Save Method'}
              </button>
              <button type="button" onClick={() => setShowForm(false)}
                className="px-5 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium text-sm hover:bg-gray-50 transition-colors">
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Methods List */}
      <div className="space-y-3">
        {isLoading ? (
          <div className="bg-white rounded-xl border border-gray-200 p-8 text-center">
            <Loader2 className="h-8 w-8 text-gray-400 animate-spin mx-auto mb-2" />
            <p className="text-gray-500 text-sm">Loading payment methods...</p>
          </div>
        ) : methods.length > 0 ? methods.map((method) => (
          <div key={method.id} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5 flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-2xl shrink-0">
                {providerIcons[method.provider] || '💳'}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{method.provider}</p>
                <div className="flex items-center gap-3 mt-0.5">
                  {method.card_last_four && (
                    <span className="text-sm text-gray-500">•••• •••• •••• {method.card_last_four}</span>
                  )}
                  {method.expiry_date && (
                    <span className="text-xs text-gray-400">Exp: {method.expiry_date}</span>
                  )}
                </div>
                <p className="text-xs text-gray-400 mt-0.5 font-mono">{method.token_reference}</p>
              </div>
            </div>
            <button
              onClick={() => handleDelete(method.id)}
              disabled={deletingId === method.id}
              className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
              title="Remove"
            >
              {deletingId === method.id ? <Loader2 className="h-5 w-5 animate-spin" /> : <Trash2 className="h-5 w-5" />}
            </button>
          </div>
        )) : (
          <div className="bg-white rounded-xl border border-gray-200 p-10 text-center">
            <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-700 font-medium">No payment methods saved</p>
            <p className="text-gray-500 text-sm mt-1">Add a card or account to make payments easier.</p>
          </div>
        )}
      </div>
    </div>
  );
}
