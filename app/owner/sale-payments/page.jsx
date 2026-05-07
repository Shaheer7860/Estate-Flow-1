'use client';

import { useEffect, useState, useCallback } from 'react';
import { getSession } from '@/lib/session';
import {
  CreditCard, Banknote, CheckCircle2, XCircle, Clock,
  Hourglass, Building2, User, DollarSign, X, AlertCircle,
} from 'lucide-react';
import { format } from 'date-fns';

const money = n => `PKR ${Number(n).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;

const STATUS = {
  'Pending_Buyer_Payment':  { label: 'Awaiting Your Payment',  color: 'text-amber-700',  bg: 'bg-amber-50',  border: 'border-amber-200',  icon: Hourglass },
  'Pending_Seller_Approval':{ label: 'Awaiting Seller Approval',color: 'text-blue-700',   bg: 'bg-blue-50',   border: 'border-blue-200',   icon: Clock },
  'Approved':               { label: 'Approved',               color: 'text-green-700',  bg: 'bg-green-50',  border: 'border-green-200',  icon: CheckCircle2 },
  'Rejected':               { label: 'Rejected',               color: 'text-red-700',    bg: 'bg-red-50',    border: 'border-red-200',    icon: XCircle },
};

function StatusBadge({ status }) {
  const cfg = STATUS[status] || { label: status, color: 'text-gray-700', bg: 'bg-gray-50', border: 'border-gray-200', icon: AlertCircle };
  const Icon = cfg.icon;
  return (
    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
      <Icon className="h-3 w-3" />{cfg.label}
    </span>
  );
}

export default function SalePaymentsPage() {
  const [user,        setUser]        = useState(null);
  const [asBuyer,     setAsBuyer]     = useState([]);
  const [asSeller,    setAsSeller]    = useState([]);
  const [loading,     setLoading]     = useState(true);
  const [tab,         setTab]         = useState('buyer');
  const [payModal,    setPayModal]    = useState(null);   // sale_payment record
  const [approveModal,setApproveModal]= useState(null);
  const [payMethods,  setPayMethods]  = useState([]);
  const [payType,     setPayType]     = useState('Card');
  const [selectedPm,  setSelectedPm]  = useState('');
  const [notes,       setNotes]       = useState('');
  const [saving,      setSaving]      = useState(false);
  const [error,       setError]       = useState('');

  const fetchAll = useCallback(async (uid) => {
    setLoading(true);
    const [b, s, pm] = await Promise.all([
      fetch(`/api/sale-payments?buyer_id=${uid}`).then(r => r.json()).catch(() => []),
      fetch(`/api/sale-payments?seller_id=${uid}`).then(r => r.json()).catch(() => []),
      fetch(`/api/payment-methods?user_id=${uid}`).then(r => r.json()).catch(() => []),
    ]);
    setAsBuyer(Array.isArray(b) ? b : []);
    setAsSeller(Array.isArray(s) ? s : []);
    setPayMethods(Array.isArray(pm) ? pm : []);
    setLoading(false);
  }, []);

  useEffect(() => {
    const session = getSession();
    if (!session?.id) return;
    setUser(session);
    fetchAll(session.id);
  }, [fetchAll]);

  async function handleSubmitPayment() {
    if (!payModal) return;
    setSaving(true); setError('');
    try {
      const body = { action: 'submit_payment', payment_type: payType, notes };
      if (payType === 'Card' && selectedPm) body.payment_method_id = parseInt(selectedPm);
      const res  = await fetch(`/api/sale-payments/${payModal.id}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed.');
      setPayModal(null);
      fetchAll(user.id);
    } catch (e) { setError(e.message); }
    finally   { setSaving(false); }
  }

  async function handleSellerAction(sp, action) {
    setSaving(true); setError('');
    try {
      const res  = await fetch(`/api/sale-payments/${sp.id}`, {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, notes }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed.');
      setApproveModal(null);
      fetchAll(user.id);
    } catch (e) { setError(e.message); }
    finally   { setSaving(false); }
  }

  const pendingSellerCount = asSeller.filter(s => s.status === 'Pending_Seller_Approval').length;

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="h-10 w-10 border-2 border-violet-500/30 border-t-violet-500 rounded-full animate-spin" />
    </div>
  );

  const tabs = [
    { key: 'buyer',  label: 'My Purchases', badge: asBuyer.filter(p => p.status === 'Pending_Buyer_Payment').length },
    { key: 'seller', label: 'Sale Approvals', badge: pendingSellerCount },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Sale Payments</h1>
        <p className="text-gray-500 mt-1 text-sm">Manage property purchase payments and sale approvals.</p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {tabs.map(t => (
          <button key={t.key} onClick={() => setTab(t.key)}
            className={`relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}>
            {t.label}
            {t.badge > 0 && (
              <span className="h-5 w-5 rounded-full bg-violet-600 text-white text-xs flex items-center justify-center font-bold">{t.badge}</span>
            )}
          </button>
        ))}
      </div>

      {/* ── Buyer tab ── */}
      {tab === 'buyer' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Properties You Are Purchasing</h2>
          </div>
          {asBuyer.length === 0 ? (
            <div className="text-center py-16">
              <Building2 className="h-10 w-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No purchase payments yet.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {asBuyer.map(sp => (
                <div key={sp.id} className="flex flex-wrap items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{sp.properties?.title}</p>
                    <p className="text-sm text-gray-500">{sp.properties?.city}{sp.properties?.state ? `, ${sp.properties?.state}` : ''}</p>
                    <p className="text-xs text-gray-400 mt-0.5">Seller: {sp.seller?.first_name} {sp.seller?.last_name}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-gray-900">{money(sp.amount)}</p>
                    <p className="text-xs text-gray-400">{sp.paid_at ? format(new Date(sp.paid_at), 'dd MMM yyyy') : 'Not paid yet'}</p>
                  </div>
                  <StatusBadge status={sp.status} />
                  {sp.status === 'Pending_Buyer_Payment' && (
                    <button onClick={() => { setPayModal(sp); setPayType(sp.payment_type || 'Card'); setSelectedPm(''); setNotes(''); setError(''); }}
                      className="px-4 py-2 bg-violet-600 hover:bg-violet-700 text-white text-sm font-medium rounded-lg transition-colors shrink-0">
                      Pay Now
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Seller tab ── */}
      {tab === 'seller' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="font-semibold text-gray-900">Sale Payments Awaiting Your Approval</h2>
          </div>
          {asSeller.length === 0 ? (
            <div className="text-center py-16">
              <DollarSign className="h-10 w-10 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-400 text-sm">No sale payments to review.</p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {asSeller.map(sp => (
                <div key={sp.id} className="flex flex-wrap items-center gap-4 px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex-1 min-w-0">
                    <p className="font-semibold text-gray-900 truncate">{sp.properties?.title}</p>
                    <p className="text-xs text-gray-500">Buyer: {sp.buyer?.first_name} {sp.buyer?.last_name} · {sp.buyer?.email}</p>
                    <p className="text-xs text-gray-400 mt-0.5">
                      Method: <span className="font-medium">{sp.payment_type}</span>
                      {sp.paid_at ? ` · Paid on ${format(new Date(sp.paid_at), 'dd MMM yyyy')}` : ''}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="font-bold text-gray-900">{money(sp.amount)}</p>
                  </div>
                  <StatusBadge status={sp.status} />
                  {sp.status === 'Pending_Seller_Approval' && (
                    <button onClick={() => { setApproveModal(sp); setNotes(''); setError(''); }}
                      className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors shrink-0">
                      Review
                    </button>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* ── Pay Now Modal ── */}
      {payModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Submit Payment</h2>
              <button onClick={() => setPayModal(null)} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-6 space-y-5">
              <div className="bg-gray-50 rounded-xl p-4 text-sm">
                <p className="font-semibold text-gray-800">{payModal.properties?.title}</p>
                <p className="text-gray-500 mt-0.5">Sale Amount: <strong className="text-gray-900">{money(payModal.amount)}</strong></p>
              </div>

              {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">{error}</p>}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Payment Method</label>
                <div className="grid grid-cols-2 gap-3">
                  {['Card', 'Cash'].map(pt => (
                    <button key={pt} onClick={() => setPayType(pt)}
                      className={`flex items-center justify-center gap-2 py-3 rounded-xl border-2 text-sm font-medium transition-all ${
                        payType === pt ? 'border-violet-500 bg-violet-50 text-violet-700' : 'border-gray-200 text-gray-600 hover:border-gray-300'
                      }`}>
                      {pt === 'Card' ? <CreditCard className="h-4 w-4" /> : <Banknote className="h-4 w-4" />}
                      {pt === 'Card' ? 'Card Payment' : 'Cash Payment'}
                    </button>
                  ))}
                </div>
              </div>

              {payType === 'Card' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Saved Card</label>
                  {payMethods.length === 0 ? (
                    <div className="border border-amber-200 bg-amber-50 rounded-lg px-4 py-3 text-sm text-amber-700 flex items-center gap-2">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      No saved cards. <a href="/owner/payment-methods" className="underline font-medium">Add a card</a> first.
                    </div>
                  ) : (
                    <select value={selectedPm} onChange={e => setSelectedPm(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-300 rounded-lg text-sm bg-white focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none">
                      <option value="">— Choose a card —</option>
                      {payMethods.map(pm => (
                        <option key={pm.id} value={pm.id}>
                          {pm.provider} •••• {pm.card_last_four} (exp {pm.expiry_date})
                        </option>
                      ))}
                    </select>
                  )}
                </div>
              )}

              {payType === 'Cash' && (
                <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-700">
                  <p className="font-medium mb-1">Cash Payment Instructions</p>
                  <p>By clicking "Confirm Payment" you confirm that you have arranged to pay <strong>{money(payModal.amount)}</strong> in cash to the seller. The seller will then verify and approve.</p>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2}
                  placeholder="Any details for the seller…"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-violet-500 focus:border-transparent outline-none" />
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => setPayModal(null)} className="flex-1 py-2.5 border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={handleSubmitPayment} disabled={saving || (payType === 'Card' && payMethods.length > 0 && !selectedPm)}
                className="flex-1 py-2.5 bg-violet-600 hover:bg-violet-700 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors">
                {saving ? 'Submitting…' : 'Confirm Payment'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ── Seller Approve/Reject Modal ── */}
      {approveModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-md">
            <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
              <h2 className="text-lg font-bold text-gray-900">Review Sale Payment</h2>
              <button onClick={() => setApproveModal(null)} className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"><X className="h-5 w-5" /></button>
            </div>
            <div className="p-6 space-y-4">
              <div className="bg-gray-50 rounded-xl p-4 text-sm space-y-1.5">
                <p><span className="text-gray-500">Property:</span> <strong>{approveModal.properties?.title}</strong></p>
                <p><span className="text-gray-500">Buyer:</span> {approveModal.buyer?.first_name} {approveModal.buyer?.last_name} ({approveModal.buyer?.email})</p>
                <p><span className="text-gray-500">Amount:</span> <strong className="text-green-700">{money(approveModal.amount)}</strong></p>
                <p><span className="text-gray-500">Method:</span> {approveModal.payment_type}</p>
                {approveModal.notes && <p><span className="text-gray-500">Notes:</span> {approveModal.notes}</p>}
              </div>

              {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-2">{error}</p>}

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes (optional)</label>
                <textarea value={notes} onChange={e => setNotes(e.target.value)} rows={2}
                  placeholder="Optional notes for your records…"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm resize-none focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none" />
              </div>

              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-xs text-amber-700">
                Approving will mark the property as <strong>Sold</strong>, set you as seller, and send an official invoice to both parties. This action cannot be undone.
              </div>
            </div>
            <div className="flex gap-3 px-6 pb-6">
              <button onClick={() => handleSellerAction(approveModal, 'reject')} disabled={saving}
                className="flex-1 py-2.5 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors disabled:opacity-60">
                {saving ? '…' : 'Reject'}
              </button>
              <button onClick={() => handleSellerAction(approveModal, 'approve')} disabled={saving}
                className="flex-1 py-2.5 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors">
                {saving ? 'Approving…' : 'Approve & Finalise'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
