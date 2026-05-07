'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Search, Eye, Trash2, Building2, CheckCircle, XCircle, Clock, KeyRound } from 'lucide-react';

const STATUS_BADGE = {
  Available:   'bg-green-50 text-green-700 border-green-200',
  Leased:      'bg-blue-50 text-blue-700 border-blue-200',
  Pending:     'bg-yellow-50 text-yellow-700 border-yellow-200',
  Rejected:    'bg-red-50 text-red-700 border-red-200',
  Sold:        'bg-gray-100 text-gray-700 border-gray-300',
};

export default function PropertiesManagementPage() {
  const [properties, setProperties] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState(null);

  useEffect(() => { fetchProperties(); }, []);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/properties?all_statuses=1&limit=100');
      const data = await res.json();
      setProperties(data.data || []);
    } catch { setProperties([]); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!confirm('Delete this property? This cannot be undone.')) return;
    setActionLoading(id + 'delete');
    try {
      const res = await fetch(`/api/properties/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error();
      await fetchProperties();
    } catch {
      alert('Failed to delete property. Please try again.');
    } finally {
      setActionLoading(null);
    }
  };

  const handleApproval = async (id, newStatus) => {
    setActionLoading(id + newStatus);
    try {
      await fetch(`/api/properties/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      fetchProperties();
    } finally { setActionLoading(null); }
  };

  const ownerName = (p) => {
    const o = p.users_properties_owner_idTousers;
    return o ? `${o.first_name} ${o.last_name}` : '—';
  };

  const ownerInitials = (p) => {
    const o = p.users_properties_owner_idTousers;
    return o ? `${o.first_name?.[0] ?? ''}${o.last_name?.[0] ?? ''}` : '?';
  };

  const search = (list) => !searchTerm ? list : list.filter(p =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.city?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.street_address?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const pending = properties.filter(p => p.status === 'Pending');
  const sold    = properties.filter(p => p.status === 'Sold');
  const leased  = properties.filter(p => p.status === 'Leased');
  const displayed = search(
    activeTab === 'pending' ? pending :
    activeTab === 'sold'    ? sold    :
    activeTab === 'leased'  ? leased  :
    properties
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Properties</h1>
          <p className="text-gray-500 mt-1">Review submissions and manage all listings.</p>
        </div>
        <div className="flex items-center gap-3">
          {pending.length > 0 && (
            <span className="inline-flex items-center gap-1.5 bg-yellow-50 border border-yellow-200 text-yellow-700 text-sm font-medium px-3 py-1.5 rounded-full">
              <Clock className="h-4 w-4" />
              {pending.length} awaiting approval
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {[
          { key: 'all',     label: `All (${properties.length})` },
          { key: 'pending', label: `Pending (${pending.length})`, alert: pending.length > 0 },
          { key: 'leased',  label: `Leased (${leased.length})` },
          { key: 'sold',    label: `Sold (${sold.length})` },
        ].map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1.5 ${
              activeTab === tab.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {tab.alert && <span className="h-2 w-2 rounded-full bg-yellow-500" />}
            {tab.label}
          </button>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
              placeholder="Search by title, city, or address..."
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Property</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Owner</th>
                <th className="px-6 py-4">Listing</th>
                <th className="px-6 py-4">Price</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={7} className="px-6 py-16 text-center">
                  <div className="h-8 w-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto" />
                </td></tr>
              ) : displayed.length === 0 ? (
                <tr><td colSpan={7} className="px-6 py-16 text-center">
                  <Building2 className="h-10 w-10 text-gray-300 mx-auto mb-3" />
                  <p className="font-medium text-gray-700">
                    {activeTab === 'pending' ? 'No pending submissions' : 'No properties found'}
                  </p>
                </td></tr>
              ) : displayed.map(p => (
                <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-14 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                        {p.property_images?.[0]?.image_url
                          ? <img src={p.property_images[0].image_url} alt="" className="h-full w-full object-cover" />
                          : <Building2 className="h-5 w-5 text-gray-300 m-auto mt-2.5" />
                        }
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 line-clamp-1">{p.title}</p>
                        <p className="text-xs text-gray-400">{p.property_types?.name}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-gray-700">
                    <p>{p.city}{p.state ? `, ${p.state}` : ''}</p>
                    <p className="text-xs text-gray-400 truncate max-w-[160px]">{p.street_address}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="h-6 w-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-700 font-bold text-xs shrink-0">
                        {ownerInitials(p)}
                      </div>
                      <span className="text-gray-900 text-sm">{ownerName(p)}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-block px-2 py-0.5 rounded text-xs font-medium ${
                      p.listing_type === 'For_Sale' ? 'bg-blue-100 text-blue-700' :
                      p.listing_type === 'For_Both' ? 'bg-purple-100 text-purple-700' :
                      'bg-emerald-100 text-emerald-700'
                    }`}>
                      {p.listing_type === 'For_Sale' ? 'For Sale' : p.listing_type === 'For_Both' ? 'Buy/Rent' : 'For Rent'}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-gray-900">
                    PKR {Number(p.base_price).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${STATUS_BADGE[p.status] || STATUS_BADGE.Pending}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex justify-end items-center gap-1.5">
                      {p.status === 'Pending' && (
                        <>
                          <button
                            onClick={() => handleApproval(p.id, 'Available')}
                            disabled={actionLoading === p.id + 'Available'}
                            className="flex items-center gap-1 px-2.5 py-1 bg-green-50 text-green-700 border border-green-200 hover:bg-green-100 rounded-lg text-xs font-medium transition-colors disabled:opacity-50"
                            title="Approve"
                          >
                            <CheckCircle className="h-3.5 w-3.5" /> Approve
                          </button>
                          <button
                            onClick={() => handleApproval(p.id, 'Rejected')}
                            disabled={actionLoading === p.id + 'Rejected'}
                            className="flex items-center gap-1 px-2.5 py-1 bg-red-50 text-red-700 border border-red-200 hover:bg-red-100 rounded-lg text-xs font-medium transition-colors disabled:opacity-50"
                            title="Reject"
                          >
                            <XCircle className="h-3.5 w-3.5" /> Reject
                          </button>
                        </>
                      )}
                      {p.status === 'Available' && (
                        <Link href={`/properties/${p.id}`}
                          className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View live"
                        >
                          <Eye className="h-4 w-4" />
                        </Link>
                      )}
                      {p.status === 'Available' && (
                        <Link
                          href={`/dashboard/leases/create?property_id=${p.id}`}
                          className="flex items-center gap-1 px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 hover:bg-blue-100 rounded-lg text-xs font-medium transition-colors"
                          title="Create Lease"
                        >
                          <KeyRound className="h-3.5 w-3.5" /> Lease
                        </Link>
                      )}
                      <button onClick={() => handleDelete(p.id)}
                        disabled={actionLoading === p.id + 'delete'}
                        className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-40"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-6 py-3 border-t border-gray-100 text-xs text-gray-400">
          Showing {displayed.length} of {activeTab === 'pending' ? pending.length : properties.length} properties
        </div>
      </div>
    </div>
  );
}
