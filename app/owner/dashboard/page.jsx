'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Building2, MapPin, Clock, CheckCircle, XCircle, AlertCircle, Eye, KeyRound, BadgeDollarSign, X, Trash2, History, DollarSign, ShoppingBag } from 'lucide-react';
import { getSession } from '@/lib/session';

function Input({ label, name, type = 'text', required, form, setForm, ...rest }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}{required && ' *'}</label>
      <input type={type} value={form[name] || ''} onChange={e => setForm(f => ({ ...f, [name]: e.target.value }))}
        required={required}
        className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
        {...rest} />
    </div>
  );
}

const STATUS_CONFIG = {
  Pending:     { label: 'Awaiting Approval',       color: 'bg-yellow-50 text-yellow-700 border-yellow-200', icon: Clock },
  Available:   { label: 'Approved & Live',          color: 'bg-green-50 text-green-700 border-green-200',   icon: CheckCircle },
  Rejected:    { label: 'Rejected',                 color: 'bg-red-50 text-red-700 border-red-200',         icon: XCircle },
  Leased:      { label: 'Leased',                   color: 'bg-blue-50 text-blue-700 border-blue-200',      icon: CheckCircle },
  Sold:        { label: 'Sold',                     color: 'bg-purple-50 text-purple-700 border-purple-200', icon: CheckCircle },
};

const EMPTY_RENT  = { party_name:'', party_email:'', party_phone:'', monthly_rent:'', security_deposit:'', lease_start:'', lease_end:'', payment_frequency:'Monthly', owner_notes:'' };
const EMPTY_SALE  = { party_name:'', party_email:'', party_phone:'', agreed_price:'', owner_notes:'' };

export default function OwnerDashboardPage() {
  const [properties,   setProperties]   = useState([]);
  const [loading,      setLoading]      = useState(true);
  const [owner,        setOwner]        = useState(null);
  const [submitting,   setSubmitting]   = useState(false);
  const [modalType,    setModalType]    = useState(null);
  const [modalProp,    setModalProp]    = useState(null);
  const [form,         setForm]         = useState({});
  const [modalError,   setModalError]   = useState('');
  const [pendingMap,   setPendingMap]   = useState({});
  const [confirmDelete,    setConfirmDelete]    = useState(null);
  const [deletingId,       setDeletingId]       = useState(null);
  const [deleteError,      setDeleteError]      = useState('');
  const [activeTab,        setActiveTab]        = useState('active');
  const [archivedProps,    setArchivedProps]    = useState([]);
  const [archiveLoading,   setArchiveLoading]   = useState(false);
  const [boughtProps,      setBoughtProps]      = useState([]);
  const [boughtLoading,    setBoughtLoading]    = useState(false);
  const [propertyOffers,   setPropertyOffers]   = useState([]);
  const [offerDropdownOpen, setOfferDropdownOpen] = useState(false);

  useEffect(() => {
    const session = getSession();
    if (session?.id) { setOwner(session); fetchProperties(session.id); }
    else setLoading(false);
  }, []);

  async function fetchProperties(ownerId) {
    try {
      const [propRes, contractRes] = await Promise.all([
        fetch(`/api/properties?owner_id=${ownerId}&all_statuses=1`),
        fetch(`/api/property-contracts?status=pending`),
      ]);
      const propData     = await propRes.json();
      const contractData = contractRes.ok ? await contractRes.json() : [];
      setProperties(propData.data || []);
      const map = {};
      contractData.forEach(c => { map[c.property_id] = c.type; });
      setPendingMap(map);
    } catch { setProperties([]); }
    finally  { setLoading(false); }
  }

  function openModal(type, property) {
    setModalType(type);
    setModalProp(property);
    setForm(type === 'rent' ? { ...EMPTY_RENT } : { ...EMPTY_SALE });
    setModalError('');
    setPropertyOffers([]);
    if (type === 'sale') {
      fetch(`/api/offers?property_id=${property.id}`)
        .then(r => r.json())
        .then(data => setPropertyOffers(Array.isArray(data) ? data : []))
        .catch(() => setPropertyOffers([]));
    }
  }

  function closeModal() { setModalType(null); setModalProp(null); setForm({}); setModalError(''); setPropertyOffers([]); setOfferDropdownOpen(false); }

  async function fetchBought(ownerId) {
    setBoughtLoading(true);
    try {
      const res  = await fetch(`/api/properties?buyer_id=${ownerId}&limit=100`);
      const data = await res.json();
      setBoughtProps(data.data || []);
    } catch { setBoughtProps([]); }
    finally  { setBoughtLoading(false); }
  }

  async function fetchArchived(ownerId) {
    setArchiveLoading(true);
    try {
      const res  = await fetch(`/api/properties?owner_id=${ownerId}&history=1&limit=100`);
      const data = await res.json();
      setArchivedProps(data.data || []);
    } catch { setArchivedProps([]); }
    finally  { setArchiveLoading(false); }
  }

  async function handleDelete(property) {
    setDeletingId(property.id);
    setDeleteError('');
    try {
      const res = await fetch(`/api/properties/${property.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to remove property.');
      setConfirmDelete(null);
      await fetchProperties(owner.id);
    } catch (err) {
      setDeleteError(err.message);
    } finally {
      setDeletingId(null);
    }
  }

  async function submitContract(e) {
    e.preventDefault();
    setSubmitting(true);
    setModalError('');
    try {
      const body = {
        property_id: modalProp.id,
        type:        modalType === 'rent' ? 'lease' : 'sale',
        party_name:  form.party_name,
        party_email: form.party_email,
        party_phone: form.party_phone,
        owner_notes: form.owner_notes,
        ...(modalType === 'rent'
          ? { monthly_rent: form.monthly_rent, security_deposit: form.security_deposit, lease_start: form.lease_start, lease_end: form.lease_end, payment_frequency: form.payment_frequency }
          : { agreed_price: form.agreed_price }),
      };
      const res  = await fetch('/api/property-contracts', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Submission failed.');
      closeModal();
      await fetchProperties(owner.id);
    } catch (err) {
      setModalError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const stats = {
    total:   properties.length,
    pending: properties.filter(p => p.status === 'Pending').length,
    live:    properties.filter(p => p.status === 'Available').length,
    rejected:properties.filter(p => p.status === 'Rejected').length,
  };


  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">My Properties</h1>
          <p className="text-gray-500 mt-1">Track and manage your submitted listings.</p>
        </div>
        <Link href="/owner/properties/new"
          className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-4 py-2.5 rounded-lg font-medium transition-colors text-sm">
          <Plus className="h-4 w-4" /> Submit Property
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Submitted',   value: stats.total,    color: 'text-gray-900' },
          { label: 'Awaiting Approval', value: stats.pending,  color: 'text-yellow-600' },
          { label: 'Live Listings',     value: stats.live,     color: 'text-green-600' },
          { label: 'Rejected',          value: stats.rejected, color: 'text-red-600' },
        ].map(s => (
          <div key={s.label} className="bg-white rounded-xl border border-gray-200 p-4 shadow-sm">
            <p className="text-sm text-gray-500">{s.label}</p>
            <p className={`text-2xl font-bold mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {[
          { key: 'active',  label: 'Active Listings' },
          { key: 'bought',  label: 'Bought Properties', icon: ShoppingBag },
          { key: 'history', label: 'Removed Properties', icon: History },
        ].map(t => (
          <button key={t.key} onClick={() => { setActiveTab(t.key); if (t.key === 'history' && owner) fetchArchived(owner.id); if (t.key === 'bought' && owner) fetchBought(owner.id); }}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === t.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}>
            {t.icon && <t.icon className="h-4 w-4" />}{t.label}
          </button>
        ))}
      </div>

      {/* ── Active listings ── */}
      {activeTab === 'active' && <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200">
          <h2 className="font-semibold text-gray-900">Submitted Listings</h2>
        </div>
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <div className="h-8 w-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
          </div>
        ) : properties.length === 0 ? (
          <div className="text-center py-20">
            <Building2 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 text-sm mb-4">No properties submitted yet.</p>
            <Link href="/owner/properties/new" className="inline-flex items-center gap-2 bg-orange-500 text-white px-5 py-2 rounded-lg text-sm font-medium">
              <Plus className="h-4 w-4" /> Submit Property
            </Link>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {properties.map(p => {
              const cfg  = STATUS_CONFIG[p.status] || STATUS_CONFIG.Pending;
              const Icon = cfg.icon;
              const img  = p.property_images?.[0]?.image_url;
              const pendingType = pendingMap[p.id];
              const canRent = p.status === 'Available' && ['For_Rent', 'For_Both'].includes(p.listing_type);
              const canSell = p.status === 'Available' && ['For_Sale', 'For_Both'].includes(p.listing_type);
              return (
                <div key={p.id} className="flex flex-wrap items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="h-14 w-20 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                    {img
                      ? <img src={img} alt={p.title} className="h-full w-full object-cover" />
                      : <div className="h-full w-full flex items-center justify-center"><Building2 className="h-6 w-6 text-gray-300" /></div>}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{p.title}</p>
                    <p className="text-sm text-gray-400 flex items-center gap-1 mt-0.5">
                      <MapPin className="h-3 w-3" /> {p.city}{p.state ? `, ${p.state}` : ''}
                    </p>
                    {pendingType && (
                      <span className="inline-flex items-center gap-1 mt-1 text-xs font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                        <Clock className="h-3 w-3" /> Pending {pendingType === 'lease' ? 'Lease' : 'Sale'} Contract — Awaiting Admin
                      </span>
                    )}
                  </div>
                  <div className="shrink-0">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.color}`}>
                      <Icon className="h-3 w-3" /> {cfg.label}
                    </span>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-gray-900 text-sm">PKR {Number(p.base_price).toLocaleString()}</p>
                    <p className="text-xs text-gray-400">{p.property_types?.name || '—'}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {p.status === 'Available' && (
                      <Link href={`/properties/${p.id}`} className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="View Live">
                        <Eye className="h-4 w-4" />
                      </Link>
                    )}
                    {canRent && !pendingType && (
                      <button onClick={() => openModal('rent', p)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium rounded-lg transition-colors">
                        <KeyRound className="h-3 w-3" /> Mark Rented
                      </button>
                    )}
                    {canSell && !pendingType && (
                      <button onClick={() => openModal('sell', p)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-medium rounded-lg transition-colors">
                        <BadgeDollarSign className="h-3 w-3" /> Mark Sold
                      </button>
                    )}
                    <button
                      onClick={() => { setConfirmDelete(p); setDeleteError(''); }}
                      className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="Remove Property"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>}

      {/* ── Bought Properties tab ── */}
      {activeTab === 'bought' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-2">
            <ShoppingBag className="h-5 w-5 text-violet-500" />
            <h2 className="font-semibold text-gray-900">Properties You Have Bought</h2>
          </div>
          {boughtLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="h-8 w-8 border-2 border-violet-300/50 border-t-violet-500 rounded-full animate-spin" />
            </div>
          ) : boughtProps.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingBag className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No purchased properties yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {boughtProps.map(p => {
                const img = p.property_images?.[0]?.image_url;
                return (
                  <div key={p.id} className="flex flex-wrap items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                    <div className="h-14 w-20 rounded-lg bg-gray-100 overflow-hidden shrink-0">
                      {img
                        ? <img src={img} alt={p.title} className="h-full w-full object-cover" />
                        : <div className="h-full w-full flex items-center justify-center"><Building2 className="h-6 w-6 text-gray-300" /></div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-gray-900 truncate">{p.title}</p>
                        <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 bg-violet-100 text-violet-700 text-xs font-semibold rounded-full border border-violet-200">
                          <ShoppingBag className="h-3 w-3" /> Bought
                        </span>
                      </div>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3" /> {p.city}{p.state ? `, ${p.state}` : ''}
                      </p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-gray-700 text-sm">PKR {Number(p.base_price).toLocaleString()}</p>
                      <p className="text-xs text-gray-400">{p.property_types?.name || '—'}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── History tab ── */}
      {activeTab === 'history' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200 flex items-center gap-2">
            <History className="h-5 w-5 text-gray-400" />
            <h2 className="font-semibold text-gray-900">Removed Properties</h2>
            <span className="ml-1 text-xs text-gray-400">— full payment history preserved</span>
          </div>
          {archiveLoading ? (
            <div className="flex items-center justify-center py-16">
              <div className="h-8 w-8 border-2 border-gray-300/50 border-t-gray-400 rounded-full animate-spin" />
            </div>
          ) : archivedProps.length === 0 ? (
            <div className="text-center py-20">
              <History className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No removed properties yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {archivedProps.map(p => {
                const img = p.property_images?.[0]?.image_url;
                const removedOn = new Date(p.deleted_at).toLocaleDateString('en-PK', { day: 'numeric', month: 'short', year: 'numeric' });
                return (
                  <div key={p.id} className="flex flex-wrap items-center gap-4 px-6 py-4 bg-gray-50/60 hover:bg-gray-50 transition-colors">
                    <div className="h-14 w-20 rounded-lg bg-gray-100 overflow-hidden shrink-0 opacity-60">
                      {img
                        ? <img src={img} alt={p.title} className="h-full w-full object-cover grayscale" />
                        : <div className="h-full w-full flex items-center justify-center"><Building2 className="h-6 w-6 text-gray-300" /></div>}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-600 truncate">{p.title}</p>
                      <p className="text-sm text-gray-400 flex items-center gap-1 mt-0.5">
                        <MapPin className="h-3 w-3" /> {p.city}{p.state ? `, ${p.state}` : ''}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5">Removed on {removedOn}</p>
                    </div>
                    <div className="text-right shrink-0">
                      <p className="font-bold text-gray-500 text-sm">PKR {Number(p.base_price).toLocaleString()}</p>
                      <p className="text-xs text-gray-400">{p.property_types?.name || '—'}</p>
                    </div>
                    <a
                      href={`/owner/payments?tab=history&property=${encodeURIComponent(p.title)}`}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs font-medium rounded-lg transition-colors shrink-0"
                    >
                      <DollarSign className="h-3.5 w-3.5" /> View Payment History
                    </a>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* ── Delete Confirmation Modal ── */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Remove Property</h2>
              <button onClick={() => setConfirmDelete(null)} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl">
                <Trash2 className="h-5 w-5 text-red-600 shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-red-800">This action cannot be undone.</p>
                  <p className="text-sm text-red-700 mt-1">
                    Removing <strong>{confirmDelete.title}</strong> will permanently delete the listing along with all
                    associated images, enquiries, and any linked leases or offers.
                  </p>
                </div>
              </div>
              {['Leased', 'Sold'].includes(confirmDelete.status) && (
                <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
                  This property is currently <strong>{confirmDelete.status}</strong>. Deleting it will also remove
                  the active lease and payment records.
                </div>
              )}
              {deleteError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{deleteError}</div>
              )}
              <div className="flex gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setConfirmDelete(null)}
                  className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(confirmDelete)}
                  disabled={deletingId === confirmDelete.id}
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-700 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
                >
                  {deletingId === confirmDelete.id
                    ? <><div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Removing…</>
                    : <><Trash2 className="h-3.5 w-3.5" /> Yes, Remove Property</>}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ── Modals ── */}
      {modalType && modalProp && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">
                {modalType === 'rent' ? '🔑 Mark Property as Rented' : '💰 Mark Property as Sold'}
              </h2>
              <button onClick={closeModal} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={submitContract} className="p-6 space-y-4">
              <div className="p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm text-blue-700">
                <strong>{modalProp.title}</strong> — PKR {Number(modalProp.base_price).toLocaleString()}
              </div>

              {modalError && (
                <div className="p-3 bg-red-50 border border-red-200 text-red-700 rounded-lg text-sm">{modalError}</div>
              )}

              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-1">
                {modalType === 'rent' ? 'Tenant' : 'Buyer'} Details
              </p>

              <Input label={modalType === 'rent' ? "Tenant's Full Name" : "Buyer's Full Name"} name="party_name" required form={form} setForm={setForm} />

              {/* Buyer Email with inline offer-picker dropdown */}
              <div className="relative">
                <label className="block text-sm font-medium text-gray-700 mb-1">Buyer's Email *</label>
                <input
                  type="email"
                  required
                  value={form.party_email || ''}
                  onChange={e => setForm(f => ({ ...f, party_email: e.target.value }))}
                  onFocus={() => modalType === 'sale' && propertyOffers.length > 0 && setOfferDropdownOpen(true)}
                  onBlur={() => setTimeout(() => setOfferDropdownOpen(false), 150)}
                  placeholder={modalType === 'sale' && propertyOffers.length > 0 ? 'Click to pick from offer submitters…' : ''}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                />
                {offerDropdownOpen && modalType === 'sale' && propertyOffers.length > 0 && (
                  <div className="absolute z-50 left-0 right-0 top-full mt-1 bg-white border border-blue-200 rounded-xl shadow-lg overflow-hidden">
                    <p className="px-3 py-2 text-xs font-semibold text-blue-600 bg-blue-50 border-b border-blue-100">Offer Submitters — click to auto-fill</p>
                    {propertyOffers.map(o => {
                      const name  = o.buyer_name  || (o.users ? `${o.users.first_name} ${o.users.last_name}` : 'Unknown');
                      const email = o.buyer_email || o.users?.email || '';
                      const amt   = `PKR ${Number(o.offer_amount).toLocaleString()}`;
                      const STATUS_CLS = { Pending: 'bg-amber-100 text-amber-700', Accepted: 'bg-green-100 text-green-700', Rejected: 'bg-red-100 text-red-600', Withdrawn: 'bg-gray-100 text-gray-500' };
                      return (
                        <button
                          key={o.id}
                          type="button"
                          onMouseDown={() => {
                            setForm(f => ({
                              ...f,
                              party_name:   name,
                              party_email:  email,
                              party_phone:  o.buyer_phone || '',
                              agreed_price: String(o.offer_amount),
                            }));
                            setOfferDropdownOpen(false);
                          }}
                          className="w-full flex items-center justify-between px-3 py-2.5 hover:bg-blue-50 transition-colors text-left border-b border-gray-100 last:border-0">
                          <div>
                            <p className="text-sm font-semibold text-gray-800">{name}</p>
                            <p className="text-xs text-gray-400">{email || '—'}{o.buyer_phone ? ` · ${o.buyer_phone}` : ''}</p>
                          </div>
                          <div className="text-right shrink-0 ml-3">
                            <p className="text-xs font-bold text-gray-700">{amt}</p>
                            <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${STATUS_CLS[o.status] || 'bg-gray-100 text-gray-600'}`}>{o.status}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <Input label="Phone Number" name="party_phone" type="tel" form={form} setForm={setForm} />

              {modalType === 'rent' ? (
                <>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-1">Agreed Rental Terms</p>
                  <Input label="Monthly Rent (PKR)" name="monthly_rent" type="number" min="1" required form={form} setForm={setForm} />
                  <Input label="Security Deposit (PKR)" name="security_deposit" type="number" min="0" required form={form} setForm={setForm} />
                  <div className="grid grid-cols-2 gap-3">
                    <Input label="Lease Start Date" name="lease_start" type="date" required form={form} setForm={setForm} />
                    <Input label="Lease End Date"   name="lease_end"   type="date" required form={form} setForm={setForm} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Frequency</label>
                    <select value={form.payment_frequency || 'Monthly'} onChange={e => setForm(f => ({ ...f, payment_frequency: e.target.value }))}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white">
                      <option value="Monthly">Monthly</option>
                      <option value="Quarterly">Quarterly</option>
                      <option value="Yearly">Yearly</option>
                    </select>
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide pt-1">Sale Terms</p>
                  <Input label="Agreed Sale Price (PKR)" name="agreed_price" type="number" min="1" required form={form} setForm={setForm} />
                </>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes for Admin (optional)</label>
                <textarea value={form.owner_notes || ''} onChange={e => setForm(f => ({ ...f, owner_notes: e.target.value }))}
                  rows={2} placeholder="Any additional context for the admin..."
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
              </div>

              <div className="flex gap-3 pt-2">
                <button type="button" onClick={closeModal}
                  className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                  Cancel
                </button>
                <button type="submit" disabled={submitting}
                  className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2">
                  {submitting && <div className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />}
                  {submitting ? 'Submitting…' : 'Submit for Admin Approval'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
