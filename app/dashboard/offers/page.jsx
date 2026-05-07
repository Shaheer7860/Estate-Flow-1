'use client';

import { useState, useEffect, useCallback } from 'react';
import { Clock, TrendingUp, Search, Building2, CheckCircle2, XCircle, Eye } from 'lucide-react';

const STATUS_STYLES = {
  Pending:   { cls: 'bg-amber-100 text-amber-700',   label: 'Pending' },
  Accepted:  { cls: 'bg-green-100 text-green-700',   label: 'Accepted' },
  Rejected:  { cls: 'bg-red-100 text-red-700',       label: 'Rejected' },
  Withdrawn: { cls: 'bg-gray-100 text-gray-600',     label: 'Withdrawn' },
};

function fmt(num) {
  return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(num);
}

export default function OffersPage() {
  const [offers, setOffers]       = useState([]);
  const [loading, setLoading]     = useState(true);
  const [search, setSearch]       = useState('');
  const [filter, setFilter]       = useState('');
  const [error, setError] = useState('');

  const fetchOffers = useCallback(async () => {
    setLoading(true);
    try {
      const url = filter ? `/api/offers?status=${filter}` : '/api/offers';
      const res = await fetch(url);
      const data = await res.json();
      setOffers(Array.isArray(data) ? data : []);
    } catch { setOffers([]); } finally { setLoading(false); }
  }, [filter]);

  useEffect(() => { fetchOffers(); }, [fetchOffers]);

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
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Property Offers</h1>
        <p className="text-gray-500 mt-1 text-sm">View all purchase offers submitted by buyers. Owners accept or reject offers from their portal.</p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">{error}</div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Offers', value: stats.total,    icon: TrendingUp,    cls: 'text-blue-600'   },
          { label: 'Pending',      value: stats.pending,  icon: Clock,         cls: 'text-amber-600'  },
          { label: 'Accepted',     value: stats.accepted, icon: CheckCircle2,  cls: 'text-green-600'  },
          { label: 'Rejected',     value: stats.rejected, icon: XCircle,       cls: 'text-red-500'    },
        ].map(({ label, value, icon: Icon, cls }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 p-5 flex items-center gap-4">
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
      <div className="bg-white border border-gray-200 rounded-xl p-4 flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input value={search} onChange={e => setSearch(e.target.value)}
            placeholder="Search by property, buyer name or email..."
            className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <select value={filter} onChange={e => setFilter(e.target.value)}
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none">
          <option value="">All Statuses</option>
          <option value="Pending">Pending</option>
          <option value="Accepted">Accepted</option>
          <option value="Rejected">Rejected</option>
          <option value="Withdrawn">Withdrawn</option>
        </select>
      </div>

      {/* Table */}
      <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-20 text-gray-400">
            <div className="h-6 w-6 border-2 border-gray-200 border-t-blue-600 rounded-full animate-spin mr-3" />
            Loading offers...
          </div>
        ) : displayed.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-gray-400">
            <Building2 className="h-12 w-12 mb-3 text-gray-300" />
            <p className="font-medium text-gray-500">No offers found</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  {['Property', 'Buyer', 'Offer Amount', 'Message', 'Status', 'Date'].map(h => (
                    <th key={h} className="px-4 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {displayed.map(offer => {
                  const { cls, label } = STATUS_STYLES[offer.status] || STATUS_STYLES.Pending;
                  return (
                    <tr key={offer.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-900 line-clamp-1">{offer.properties?.title ?? '—'}</p>
                        <p className="text-gray-400 text-xs">{offer.properties?.city ?? ''}</p>
                        {offer.properties?.status === 'Sold' && (
                          <span className="inline-block mt-1 text-xs bg-purple-100 text-purple-600 px-1.5 py-0.5 rounded font-semibold">SOLD</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <p className="font-medium text-gray-800">
                          {offer.buyer_name || (offer.users ? `${offer.users.first_name} ${offer.users.last_name}` : '—')}
                        </p>
                        <p className="text-gray-400 text-xs">{offer.buyer_email || offer.users?.email || '—'}</p>
                        {offer.buyer_phone && <p className="text-gray-400 text-xs">{offer.buyer_phone}</p>}
                      </td>
                      <td className="px-4 py-3 font-bold text-gray-900">{fmt(offer.offer_amount)}</td>
                      <td className="px-4 py-3 max-w-[180px]">
                        <p className="text-gray-600 text-xs line-clamp-2">{offer.message || '—'}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span className={`inline-block px-2.5 py-1 rounded-full text-xs font-semibold ${cls}`}>{label}</span>
                      </td>
                      <td className="px-4 py-3 text-gray-500 text-xs whitespace-nowrap">
                        {offer.created_at ? new Date(offer.created_at).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' }) : '—'}
                      </td>
                    </tr>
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
