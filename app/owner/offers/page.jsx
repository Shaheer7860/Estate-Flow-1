'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, XCircle, Clock, TrendingUp, Search, Building2, Handshake, MessageCircle, ChevronDown, ChevronUp } from 'lucide-react';
import OfferChat from '@/components/OfferChat';
import { getSession } from '@/lib/session';

const STATUS_STYLES = {
  Pending:   { cls: 'bg-amber-100 text-amber-700',  label: 'Pending' },
  Accepted:  { cls: 'bg-green-100 text-green-700',  label: 'Accepted' },
  Rejected:  { cls: 'bg-red-100 text-red-700',      label: 'Rejected' },
  Withdrawn: { cls: 'bg-gray-100 text-gray-600',    label: 'Withdrawn' },
};

function fmt(num) {
  return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(num);
}

export default function OwnerOffersPage() {
  const [offers, setOffers]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [filter, setFilter]       = useState('');
  const [actioning, setActioning] = useState(null);
  const [error, setError]         = useState('');
  const [owner, setOwner]         = useState(null);
  const [openChat, setOpenChat]   = useState(null);

  useEffect(() => {
    const session = getSession();
    if (session?.id) setOwner(session);
  }, []);

  const fetchOffers = useCallback(async () => {
    if (!owner?.id) return;
    setLoading(true);
    try {
      const params = new URLSearchParams({ owner_id: owner.id });
      if (filter) params.set('status', filter);
      const res  = await fetch(`/api/offers?${params}`);
      const data = await res.json();
      setOffers(Array.isArray(data) ? data : []);
    } catch { setOffers([]); } finally { setLoading(false); }
  }, [owner, filter]);

  useEffect(() => { fetchOffers(); }, [fetchOffers]);

  async function handleAction(offerId, status) {
    if (!owner?.id) return;
    setActioning(offerId + status);
    setError('');
    try {
      const res = await fetch(`/api/offers/${offerId}`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ status, owner_id: owner.id }),
      });
      if (!res.ok) {
        const d = await res.json();
        throw new Error(d.error || 'Action failed.');
      }
      await fetchOffers();
    } catch (err) { setError(err.message); } finally { setActioning(null); }
  }

  const displayed = offers.filter(o => {
    if (!search) return true;
    const q = search.toLowerCase();
    return (
      o.properties?.title?.toLowerCase().includes(q) ||
      o.buyer_name?.toLowerCase().includes(q) ||
      o.buyer_email?.toLowerCase().includes(q)
    );
  });

  const stats = {
    total:    offers.length,
    pending:  offers.filter(o => o.status === 'Pending').length,
    accepted: offers.filter(o => o.status === 'Accepted').length,
    rejected: offers.filter(o => o.status === 'Rejected').length,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-orange-100 rounded-xl">
          <Handshake className="h-5 w-5 text-orange-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Purchase Offers</h1>
          <p className="text-gray-500 mt-0.5 text-sm">Review and respond to offers received on your properties.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">{error}</div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Offers',  value: stats.total,    icon: TrendingUp,   cls: 'text-blue-600'  },
          { label: 'Awaiting You',  value: stats.pending,  icon: Clock,        cls: 'text-amber-600' },
          { label: 'Accepted',      value: stats.accepted, icon: CheckCircle2, cls: 'text-green-600' },
          { label: 'Rejected',      value: stats.rejected, icon: XCircle,      cls: 'text-red-500'   },
        ].map(({ label, value, icon: Icon, cls }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4 shadow-sm">
            <div className={`p-3 rounded-xl bg-gray-50 ${cls}`}>
              <Icon className="h-5 w-5" />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{value}</p>
              <p className="text-gray-500 text-xs">{label}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3 shadow-sm">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by property, buyer name or email..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-orange-400 outline-none" />
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-orange-400 outline-none">
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-400">
            <div className="h-6 w-6 border-2 border-gray-200 border-t-orange-500 rounded-full animate-spin mr-3" />
            Loading offers...
          </div>
        ) : displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Handshake className="h-12 w-12 mb-3 text-gray-300" />
            <p className="font-medium text-gray-500">No offers yet</p>
            <p className="text-sm text-gray-400 mt-1">Offers on your listed properties will appear here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Property', 'Buyer Details', 'Offer Amount', 'vs. Asking', 'Message', 'Status', 'Date', 'Action'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {displayed.map(offer => {
                  const { cls, label } = STATUS_STYLES[offer.status] || STATUS_STYLES.Pending;
                  const isActioning = actioning !== null;
                  const askingPrice = Number(offer.properties?.base_price ?? 0);
                  const offerAmt    = Number(offer.offer_amount);
                  const diff        = askingPrice > 0 ? ((offerAmt - askingPrice) / askingPrice * 100).toFixed(1) : null;
                  const buyerName   = offer.buyer_name || (offer.users ? `${offer.users.first_name} ${offer.users.last_name}` : '—');
                  const buyerEmail  = offer.buyer_email || offer.users?.email || '—';

                  return (
                    <React.Fragment key={offer.id}>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900 line-clamp-1">{offer.properties?.title ?? '—'}</p>
                        <p className="text-gray-400 text-xs">{offer.properties?.city ?? ''}</p>
                        {offer.properties?.status === 'Sold' && (
                          <span className="inline-block mt-1 text-xs bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded font-semibold">SOLD</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-800">{buyerName}</p>
                        <p className="text-gray-400 text-xs">{buyerEmail}</p>
                        {offer.buyer_phone && <p className="text-gray-400 text-xs">{offer.buyer_phone}</p>}
                      </td>
                      <td className="px-4 py-3 font-bold text-gray-900">{fmt(offerAmt)}</td>
                      <td className="px-4 py-3">
                        {diff !== null ? (
                          <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                            parseFloat(diff) >= 0
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-600'
                          }`}>
                            {parseFloat(diff) >= 0 ? '+' : ''}{diff}%
                          </span>
                        ) : '—'}
                      </td>
                      <td className="px-4 py-3 max-w-[160px]">
                        <p className="text-gray-600 text-xs line-clamp-2">{offer.message || '—'}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${cls}`}>{label}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">
                        {offer.created_at ? new Date(offer.created_at).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex flex-col gap-1.5 min-w-[100px]">
                          {offer.status === 'Pending' && (
                            <>
                              <button
                                onClick={() => handleAction(offer.id, 'Accepted')}
                                disabled={isActioning}
                                className="w-full px-3 py-1.5 bg-green-600 hover:bg-green-700 text-white text-xs font-semibold rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-1"
                              >
                                <CheckCircle2 className="h-3 w-3" /> Accept
                              </button>
                              <button
                                onClick={() => handleAction(offer.id, 'Rejected')}
                                disabled={isActioning}
                                className="w-full px-3 py-1.5 bg-red-50 hover:bg-red-100 text-red-600 text-xs font-semibold rounded-lg border border-red-200 transition-colors disabled:opacity-50 flex items-center justify-center gap-1"
                              >
                                <XCircle className="h-3 w-3" /> Reject
                              </button>
                            </>
                          )}
                          <button
                            onClick={() => setOpenChat(openChat === offer.id ? null : offer.id)}
                            className={`w-full px-3 py-1.5 text-xs font-semibold rounded-lg border transition-colors flex items-center justify-center gap-1 ${
                              openChat === offer.id
                                ? 'bg-teal-600 text-white border-teal-600'
                                : 'border-gray-200 text-gray-600 hover:bg-gray-50'
                            }`}
                          >
                            <MessageCircle className="h-3 w-3" />
                            {openChat === offer.id ? 'Close Chat' : 'Chat'}
                          </button>
                        </div>
                      </td>
                    </tr>
                    {openChat === offer.id && owner && (
                      <tr key={`chat-${offer.id}`}>
                        <td colSpan={8} className="px-0 py-0 border-t border-teal-100">
                          <div className="bg-teal-50/40">
                            <div className="px-4 py-2 flex items-center gap-2 border-b border-teal-100">
                              <MessageCircle className="h-4 w-4 text-teal-600" />
                              <span className="text-sm font-semibold text-teal-700">Chat with Buyer — {offer.properties?.title}</span>
                            </div>
                            <OfferChat
                              offerId={offer.id}
                              currentUserId={owner.id}
                              currentRole="Owner"
                              offerAmount={offer.offer_amount}
                              onCounterSent={fetchOffers}
                            />
                          </div>
                        </td>
                      </tr>
                    )}
                    </React.Fragment>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
