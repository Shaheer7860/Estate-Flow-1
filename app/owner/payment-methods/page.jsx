'use client';

import { useEffect, useState } from 'react';
import { CreditCard, Plus, Trash2, X, AlertCircle, CheckCircle2, ShieldCheck } from 'lucide-react';
import { getSession } from '@/lib/session';

const PROVIDERS = ['Visa', 'Mastercard', 'JazzCash', 'EasyPaisa', 'Bank Transfer', 'Other'];

const PROVIDER_COLORS = {
  Visa:           'bg-blue-600',
  Mastercard:     'bg-red-600',
  JazzCash:       'bg-orange-500',
  EasyPaisa:      'bg-green-600',
  'Bank Transfer':'bg-gray-600',
  Other:          'bg-violet-600',
};

const EMPTY = { provider: 'Visa', token_reference: '', card_last_four: '', expiry_date: '' };

export default function PaymentMethodsPage() {
  const [user,    setUser]    = useState(null);
  const [methods, setMethods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showAdd, setShowAdd] = useState(false);
  const [form,    setForm]    = useState({ ...EMPTY });
  const [saving,  setSaving]  = useState(false);
  const [deleting,setDeleting]= useState(null);
  const [error,   setError]   = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    const session = getSession();
    if (session?.id) { setUser(session); fetchMethods(session.id); }
    else setLoading(false);
  }, []);

  async function fetchMethods(uid) {
    setLoading(true);
    try {
      const res  = await fetch(`/api/payment-methods?user_id=${uid}`);
      const data = await res.json();
      setMethods(Array.isArray(data) ? data : []);
    } catch { setMethods([]); }
    finally  { setLoading(false); }
  }

  async function handleAdd(e) {
    e.preventDefault();
    if (!user) return;
    setSaving(true); setError(''); setSuccess('');
    try {
      const res  = await fetch('/api/payment-methods', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ user_id: user.id, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to add card.');
      setSuccess('Card added successfully.');
      setShowAdd(false);
      setForm({ ...EMPTY });
      await fetchMethods(user.id);
    } catch (err) { setError(err.message); }
    finally     { setSaving(false); }
  }

  async function handleDelete(id) {
    setDeleting(id); setError(''); setSuccess('');
    try {
      const res = await fetch(`/api/payment-methods/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete.');
      setSuccess('Card removed.');
      await fetchMethods(user.id);
    } catch (err) { setError(err.message); }
    finally     { setDeleting(null); }
  }

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payment Methods</h1>
          <p className="text-gray-500 mt-1 text-sm">Manage your saved cards for sale payments.</p>
        </div>
        <button
          onClick={() => { setShowAdd(true); setForm({ ...EMPTY }); setError(''); }}
          className="flex items-center gap-2 px-4 py-2.5 bg-violet-600 hover:bg-violet-700 text-white rounded-xl text-sm font-medium transition-colors">
          <Plus className="h-4 w-4" /> Add Card
        </button>
      </div>

      {error   && <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm"><AlertCircle className="h-4 w-4 shrink-0" />{error}</div>}
      {success && <div className="flex items-center gap-2 p-3 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm"><CheckCircle2 className="h-4 w-4 shrink-0" />{success}</div>}

      {/* Cards list */}
      <div className="space-y-3">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <div className="h-8 w-8 border-2 border-violet-300/50 border-t-violet-500 rounded-full animate-spin" />
          </div>
        ) : methods.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl p-12 text-center shadow-sm">
            <CreditCard className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="font-medium text-gray-500">No payment methods yet</p>
            <p className="text-sm text-gray-400 mt-1">Add a card to use for sale payments.</p>
            <button
              onClick={() => { setShowAdd(true); setForm({ ...EMPTY }); }}
              className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white rounded-lg text-sm font-medium transition-colors">
              <Plus className="h-4 w-4" /> Add your first card
            </button>
          </div>
        ) : (
          methods.map(m => {
            const bg = PROVIDER_COLORS[m.provider] || 'bg-violet-600';
            return (
              <div key={m.id} className="bg-white border border-gray-200 rounded-2xl p-5 shadow-sm flex items-center gap-4">
                <div className={`${bg} h-12 w-12 rounded-xl flex items-center justify-center shrink-0`}>
                  <CreditCard className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900">{m.provider}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-0.5">
                    {m.card_last_four && (
                      <span className="text-sm text-gray-500 font-mono">•••• •••• •••• {m.card_last_four}</span>
                    )}
                    {m.expiry_date && (
                      <span className="text-xs text-gray-400">Exp: {m.expiry_date}</span>
                    )}
                    {m.token_reference && (
                      <span className="text-xs text-gray-400 truncate max-w-[120px]">Ref: {m.token_reference}</span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(m.id)}
                  disabled={deleting === m.id}
                  className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50 shrink-0">
                  {deleting === m.id
                    ? <div className="h-4 w-4 border-2 border-red-400/30 border-t-red-400 rounded-full animate-spin" />
                    : <Trash2 className="h-4 w-4" />}
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Security note */}
      {methods.length > 0 && (
        <div className="flex items-start gap-3 p-4 bg-gray-50 border border-gray-200 rounded-xl text-sm text-gray-500">
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-green-500" />
          Your payment details are stored securely and only used for property sale transactions.
        </div>
      )}

      {/* Add Card Modal */}
      {showAdd && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Add Payment Card</h2>
              <button onClick={() => setShowAdd(false)} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleAdd} className="p-6 space-y-4">
              {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">{error}</p>}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Card Provider *</label>
                <select
                  value={form.provider}
                  onChange={e => setForm(f => ({ ...f, provider: e.target.value }))}
                  className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none">
                  {PROVIDERS.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Card / Account Reference *</label>
                <input
                  required
                  value={form.token_reference}
                  onChange={e => setForm(f => ({ ...f, token_reference: e.target.value }))}
                  placeholder="e.g. IBAN, account number, or token"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none" />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Last 4 Digits</label>
                  <input
                    maxLength={4}
                    value={form.card_last_four}
                    onChange={e => setForm(f => ({ ...f, card_last_four: e.target.value.replace(/\D/g, '') }))}
                    placeholder="1234"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Expiry Date</label>
                  <input
                    value={form.expiry_date}
                    onChange={e => setForm(f => ({ ...f, expiry_date: e.target.value }))}
                    placeholder="MM/YY"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none" />
                </div>
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setShowAdd(false)}
                  className="flex-1 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={saving}
                  className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                  {saving && <div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  {saving ? 'Saving…' : 'Save Card'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
