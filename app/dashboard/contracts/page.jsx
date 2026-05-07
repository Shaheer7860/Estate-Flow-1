'use client';

import { useState, useEffect } from 'react';
import { FileText, CheckCircle, XCircle, Building2, User, Phone, Mail, Calendar, DollarSign, Clock, ChevronDown, ChevronUp } from 'lucide-react';

const TYPE_BADGE   = { sale:  'bg-purple-50 text-purple-700 border-purple-200', lease: 'bg-blue-50 text-blue-700 border-blue-200' };
const STATUS_BADGE = { pending: 'bg-yellow-50 text-yellow-700 border-yellow-200', approved: 'bg-green-50 text-green-700 border-green-200', rejected: 'bg-red-50 text-red-700 border-red-200' };

function fmt(d)   { return d ? new Date(d).toLocaleDateString('en-PK', { dateStyle: 'medium' }) : '—'; }
function money(n) { return n ? `PKR ${Number(n).toLocaleString()}` : '—'; }

export default function ContractsPage() {
  const [contracts,    setContracts]    = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [filter,       setFilter]       = useState('pending');
  const [expanded,     setExpanded]     = useState(null);
  const [processing,   setProcessing]   = useState(null);
  const [adminNotes,   setAdminNotes]   = useState({});
  const [actionResult, setActionResult] = useState({});

  useEffect(() => { fetchContracts(); }, [filter]);

  async function fetchContracts() {
    setLoading(true);
    try {
      const res  = await fetch(`/api/property-contracts${filter !== 'all' ? `?status=${filter}` : ''}`);
      const data = await res.json();
      setContracts(Array.isArray(data) ? data : []);
    } catch { setContracts([]); }
    finally  { setLoading(false); }
  }

  async function handleApprove(id) {
    if (!confirm('Approve this contract? This will create the user account, update property status, and send emails.')) return;
    setProcessing(id);
    setActionResult(r => ({ ...r, [id]: null }));
    try {
      const res  = await fetch(`/api/property-contracts/${id}/approve`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ admin_notes: adminNotes[id] || '' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Approval failed.');
      setActionResult(r => ({ ...r, [id]: { ok: true, msg: data.message } }));
      fetchContracts();
    } catch (err) {
      setActionResult(r => ({ ...r, [id]: { ok: false, msg: err.message } }));
    } finally {
      setProcessing(null);
    }
  }

  async function handleReject(id) {
    const notes = adminNotes[id] || '';
    if (!notes.trim()) { alert('Please enter a rejection reason in the admin notes before rejecting.'); return; }
    if (!confirm('Reject this contract?')) return;
    setProcessing(id);
    try {
      const res = await fetch(`/api/property-contracts/${id}/approve`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ admin_notes: notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Rejection failed.');
      setActionResult(r => ({ ...r, [id]: { ok: true, msg: 'Contract rejected.' } }));
      fetchContracts();
    } catch (err) {
      setActionResult(r => ({ ...r, [id]: { ok: false, msg: err.message } }));
    } finally {
      setProcessing(null);
    }
  }

  const counts = {
    pending:  contracts.filter(c => c.status === 'pending').length,
    approved: contracts.filter(c => c.status === 'approved').length,
    rejected: contracts.filter(c => c.status === 'rejected').length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Property Contracts</h1>
          <p className="text-gray-500 mt-1">Review and approve sale or lease contract requests from owners.</p>
        </div>
        <div className="flex items-center gap-2 bg-yellow-50 border border-yellow-200 text-yellow-700 px-3 py-2 rounded-lg text-sm font-medium">
          <Clock className="h-4 w-4" />
          {counts.pending} Pending
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
        {[
          { key: 'pending',  label: 'Pending',  count: counts.pending  },
          { key: 'approved', label: 'Approved', count: counts.approved },
          { key: 'rejected', label: 'Rejected', count: counts.rejected },
          { key: 'all',      label: 'All',      count: null            },
        ].map(t => (
          <button key={t.key} onClick={() => setFilter(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === t.key ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500 hover:text-gray-700'}`}>
            {t.label}{t.count !== null ? ` (${t.count})` : ''}
          </button>
        ))}
      </div>

      {/* Cards */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="h-8 w-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
        </div>
      ) : contracts.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-20 text-center">
          <FileText className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <p className="text-gray-500 font-medium">No {filter !== 'all' ? filter : ''} contracts found.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {contracts.map(c => {
            const prop   = c.properties;
            const owner  = prop?.users_properties_owner_idTousers;
            const isOpen = expanded === c.id;
            const result = actionResult[c.id];

            return (
              <div key={c.id} className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
                {/* Card Header */}
                <div className="flex flex-wrap items-center gap-4 px-6 py-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => setExpanded(isOpen ? null : c.id)}>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${TYPE_BADGE[c.type]}`}>
                        {c.type === 'sale' ? '💰 Sale' : '🔑 Lease'}
                      </span>
                      <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${STATUS_BADGE[c.status]}`}>
                        {c.status.charAt(0).toUpperCase() + c.status.slice(1)}
                      </span>
                    </div>
                    <h3 className="font-semibold text-gray-900 mt-1.5 truncate">{prop?.title || '—'}</h3>
                    <p className="text-sm text-gray-400 mt-0.5">{prop?.city}{prop?.street_address ? ` · ${prop.street_address}` : ''}</p>
                  </div>

                  <div className="text-sm text-gray-700 min-w-[160px]">
                    <p className="font-medium">{c.party_name}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{c.party_email}</p>
                  </div>

                  <div className="text-sm text-right min-w-[120px]">
                    <p className="font-bold text-gray-900">{c.type === 'sale' ? money(c.agreed_price) : money(c.monthly_rent) + '/mo'}</p>
                    <p className="text-gray-400 text-xs mt-0.5">{fmt(c.created_at)}</p>
                  </div>

                  <div className="text-gray-400">
                    {isOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
                  </div>
                </div>

                {/* Expanded Details + Actions */}
                {isOpen && (
                  <div className="border-t border-gray-100 px-6 py-5 bg-gray-50 space-y-5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Property Info */}
                      <div className="space-y-3">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                          <Building2 className="h-3.5 w-3.5" /> Property
                        </p>
                        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-1.5 text-sm">
                          <p><span className="text-gray-500">Title:</span> <span className="font-medium text-gray-900">{prop?.title}</span></p>
                          <p><span className="text-gray-500">Address:</span> <span className="text-gray-900">{prop?.street_address}, {prop?.city}</span></p>
                          <p><span className="text-gray-500">Owner:</span> <span className="text-gray-900">{owner?.first_name} {owner?.last_name} ({owner?.email})</span></p>
                          <p><span className="text-gray-500">Listing Price:</span> <span className="font-semibold text-gray-900">{money(prop?.base_price)}</span></p>
                        </div>
                      </div>

                      {/* Party Info */}
                      <div className="space-y-3">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                          <User className="h-3.5 w-3.5" /> {c.type === 'sale' ? 'Buyer' : 'Tenant'}
                        </p>
                        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-1.5 text-sm">
                          <p className="flex items-center gap-2"><User className="h-3.5 w-3.5 text-gray-400" /> <span className="font-medium text-gray-900">{c.party_name}</span></p>
                          <p className="flex items-center gap-2"><Mail className="h-3.5 w-3.5 text-gray-400" /> {c.party_email}</p>
                          {c.party_phone && <p className="flex items-center gap-2"><Phone className="h-3.5 w-3.5 text-gray-400" /> {c.party_phone}</p>}
                        </div>
                      </div>

                      {/* Contract Terms */}
                      <div className="space-y-3">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide flex items-center gap-1.5">
                          <DollarSign className="h-3.5 w-3.5" /> Contract Terms
                        </p>
                        <div className="bg-white border border-gray-200 rounded-lg p-4 space-y-1.5 text-sm">
                          {c.type === 'sale' ? (
                            <p><span className="text-gray-500">Agreed Price:</span> <span className="font-bold text-gray-900">{money(c.agreed_price)}</span></p>
                          ) : (
                            <>
                              <p><span className="text-gray-500">Monthly Rent:</span> <span className="font-bold text-gray-900">{money(c.monthly_rent)}</span></p>
                              <p><span className="text-gray-500">Security Deposit:</span> <span className="text-gray-900">{money(c.security_deposit)}</span></p>
                              <p><span className="text-gray-500">Lease Period:</span> <span className="text-gray-900">{fmt(c.lease_start)} → {fmt(c.lease_end)}</span></p>
                              <p><span className="text-gray-500">Payment Schedule:</span> <span className="text-gray-900">{c.payment_frequency}</span></p>
                            </>
                          )}
                        </div>
                      </div>

                      {/* Owner Notes */}
                      {c.owner_notes && (
                        <div className="space-y-3">
                          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Owner Notes</p>
                          <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 text-sm text-amber-800">{c.owner_notes}</div>
                        </div>
                      )}
                    </div>

                    {/* Admin Notes + Actions */}
                    {c.status === 'pending' && (
                      <div className="space-y-3 pt-2 border-t border-gray-200">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">Admin Notes (required for rejection)</label>
                          <textarea
                            value={adminNotes[c.id] || ''}
                            onChange={e => setAdminNotes(n => ({ ...n, [c.id]: e.target.value }))}
                            rows={2}
                            placeholder="Optional notes for the owner..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none bg-white"
                          />
                        </div>

                        {result && (
                          <div className={`p-3 rounded-lg text-sm font-medium ${result.ok ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                            {result.msg}
                          </div>
                        )}

                        <div className="flex gap-3">
                          <button
                            onClick={() => handleReject(c.id)}
                            disabled={processing === c.id}
                            className="flex items-center gap-2 px-4 py-2.5 border border-red-300 text-red-600 hover:bg-red-50 rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                          >
                            <XCircle className="h-4 w-4" /> Reject
                          </button>
                          <button
                            onClick={() => handleApprove(c.id)}
                            disabled={processing === c.id}
                            className="flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors disabled:opacity-50"
                          >
                            {processing === c.id
                              ? <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              : <CheckCircle className="h-4 w-4" />}
                            {processing === c.id ? 'Processing…' : 'Approve & Create Contract'}
                          </button>
                        </div>
                        <p className="text-xs text-gray-400">
                          Approving will: create a {c.type === 'sale' ? 'new owner account' : 'tenant account'} for {c.party_email},
                          {c.type === 'lease' ? ' generate payment invoices,' : ' transfer property ownership,'} and email contracts to both parties.
                        </p>
                      </div>
                    )}

                    {c.status !== 'pending' && c.admin_notes && (
                      <div className="pt-2 border-t border-gray-200">
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1">Admin Notes</p>
                        <p className="text-sm text-gray-700">{c.admin_notes}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
