'use client';

import { useEffect, useState, useCallback, useMemo, useRef } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  CheckCircle2, Clock, DollarSign, Building2, User,
  Calendar, CreditCard, Hourglass, XCircle, AlertCircle,
  ChevronDown, TrendingUp, Filter,
} from 'lucide-react';
import { format } from 'date-fns';
import { getSession } from '@/lib/session';

const money = n => `PKR ${Number(n).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;

const STATUS_CFG = {
  Paid:                   { label: 'Paid',              color: 'text-green-700',  bg: 'bg-green-50',  border: 'border-green-200',  icon: CheckCircle2 },
  Pending:                { label: 'Pending',           color: 'text-yellow-700', bg: 'bg-yellow-50', border: 'border-yellow-200', icon: Clock },
  Overdue:                { label: 'Overdue',           color: 'text-red-700',    bg: 'bg-red-50',    border: 'border-red-200',    icon: XCircle },
  Partially_Paid:         { label: 'Partially Paid',    color: 'text-blue-700',   bg: 'bg-blue-50',   border: 'border-blue-200',   icon: AlertCircle },
  Pending_Owner_Approval: { label: 'Awaiting Approval', color: 'text-amber-700',  bg: 'bg-amber-50',  border: 'border-amber-200',  icon: Hourglass },
};

export default function OwnerPaymentsPage() {
  const [allPayments,  setAllPayments]  = useState(undefined);
  const [approvingId,  setApprovingId]  = useState(null);
  const [error,        setError]        = useState('');
  const [owner,        setOwner]        = useState(null);
  const [tab,          setTab]          = useState('approvals');
  const [propFilter,   setPropFilter]   = useState('all');
  const searchParams   = useSearchParams();
  const deepLinked     = useRef(false);

  const fetchAll = useCallback(async (ownerId) => {
    try {
      const res  = await fetch(`/api/payments?owner_id=${ownerId}`);
      const data = await res.json();
      setAllPayments(Array.isArray(data) ? data : []);
    } catch {
      setAllPayments([]);
    }
  }, []);

  useEffect(() => {
    const session = getSession();
    if (!session?.id) return;
    setOwner(session);
    fetchAll(session.id);
  }, [fetchAll]);

  useEffect(() => {
    if (deepLinked.current) return;
    const tabParam  = searchParams.get('tab');
    const propParam = searchParams.get('property');
    if (tabParam === 'history') {
      setTab('history');
      if (propParam) setPropFilter(decodeURIComponent(propParam));
      deepLinked.current = true;
    }
  }, [searchParams]);

  async function handleApprove(paymentId) {
    setError('');
    setApprovingId(paymentId);
    try {
      const res  = await fetch(`/api/payments/${paymentId}`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ action: 'owner_approve' }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Approval failed.');
      await fetchAll(owner.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setApprovingId(null);
    }
  }

  /* ── derived data ── */
  const pending  = useMemo(() => (allPayments || []).filter(p => p.status === 'Pending_Owner_Approval'), [allPayments]);
  const history  = useMemo(() => allPayments || [], [allPayments]);

  const properties = useMemo(() => {
    const map = {};
    (allPayments || []).forEach(p => {
      const prop = p.leases?.properties;
      if (prop && !map[prop.title]) map[prop.title] = prop.title;
    });
    return Object.keys(map);
  }, [allPayments]);

  const filteredHistory = useMemo(() =>
    propFilter === 'all'
      ? history
      : history.filter(p => p.leases?.properties?.title === propFilter),
  [history, propFilter]);

  const stats = useMemo(() => ({
    collected: (allPayments || []).filter(p => p.status === 'Paid').reduce((s, p) => s + Number(p.amount_paid || 0), 0),
    pending:   (allPayments || []).filter(p => p.status === 'Pending_Owner_Approval').length,
    overdue:   (allPayments || []).filter(p => p.status === 'Overdue').length,
    total:     (allPayments || []).length,
  }), [allPayments]);

  const loading = allPayments === undefined;

  return (
    <div className="space-y-6">

      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Payments</h1>
        <p className="text-gray-500 mt-1">Approve incoming rent payments and view the full history for your properties.</p>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">{error}</div>
      )}

      {/* Summary cards */}
      {!loading && (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Total Collected',      value: money(stats.collected), icon: TrendingUp,   color: 'bg-green-100 text-green-600' },
            { label: 'Awaiting Approval',    value: stats.pending,          icon: Hourglass,    color: 'bg-amber-100 text-amber-600' },
            { label: 'Overdue',              value: stats.overdue,          icon: XCircle,      color: 'bg-red-100 text-red-600' },
            { label: 'Total Invoices',       value: stats.total,            icon: DollarSign,   color: 'bg-blue-100 text-blue-600' },
          ].map(s => {
            const Icon = s.icon;
            return (
              <div key={s.label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-4">
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${s.color}`}>
                  <Icon className="h-4.5 w-4.5 h-5 w-5" />
                </div>
                <p className="text-xs text-gray-500">{s.label}</p>
                <p className="text-xl font-bold text-gray-900 mt-0.5">{s.value}</p>
              </div>
            );
          })}
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {[
          { key: 'approvals', label: 'Pending Approvals', badge: stats.pending },
          { key: 'history',   label: 'Payment History' },
        ].map(t => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              tab === t.key
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
            {t.badge > 0 && (
              <span className="bg-amber-500 text-white text-xs font-bold px-1.5 py-0.5 rounded-full leading-none">
                {t.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* ── TAB: Pending Approvals ── */}
      {tab === 'approvals' && (
        <>
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-sm text-blue-800 flex items-start gap-3">
            <Clock className="h-5 w-5 shrink-0 mt-0.5 text-blue-500" />
            <span>
              When a tenant submits a rent payment it appears here. Once you <strong>Approve</strong>, the payment
              is marked as paid and an invoice is automatically emailed to both you and your tenant.
            </span>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="h-8 w-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
            </div>
          ) : pending.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm py-20 text-center">
              <CheckCircle2 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
              <p className="text-gray-700 font-medium text-lg">All caught up!</p>
              <p className="text-gray-400 text-sm mt-1">No payments are waiting for your approval right now.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {pending.map(payment => {
                const property    = payment.leases?.properties;
                const tenant      = payment.users;
                const isApproving = approvingId === payment.id;
                return (
                  <div key={payment.id} className="bg-white rounded-xl border border-amber-200 shadow-sm overflow-hidden">
                    <div className="h-1 bg-gradient-to-r from-amber-400 to-orange-400" />
                    <div className="p-5">
                      <div className="flex items-start justify-between gap-4 flex-wrap">
                        <div className="space-y-3 flex-1 min-w-[240px]">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span className="font-bold text-gray-900 text-base">
                              #INV-{String(payment.id).padStart(4, '0')}
                            </span>
                            <span className="inline-flex items-center gap-1 bg-amber-100 text-amber-700 text-xs font-semibold px-2.5 py-0.5 rounded-full border border-amber-200">
                              <Hourglass className="h-3 w-3" /> Awaiting Your Approval
                            </span>
                          </div>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm">
                            <div className="flex items-center gap-2 text-gray-600">
                              <Building2 className="h-4 w-4 text-gray-400 shrink-0" />
                              <span className="font-medium text-gray-900 truncate">{property?.title || '—'}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <User className="h-4 w-4 text-gray-400 shrink-0" />
                              <span>
                                {tenant ? `${tenant.first_name} ${tenant.last_name}` : '—'}
                                {tenant?.email && <span className="text-gray-400 text-xs ml-1">({tenant.email})</span>}
                              </span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <Calendar className="h-4 w-4 text-gray-400 shrink-0" />
                              <span>Due: <strong>{format(new Date(payment.due_date), 'MMM d, yyyy')}</strong></span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-600">
                              <CreditCard className="h-4 w-4 text-gray-400 shrink-0" />
                              <span>Paid on: <strong>{payment.paid_at ? format(new Date(payment.paid_at), 'MMM d, yyyy') : 'N/A'}</strong></span>
                            </div>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-3 shrink-0">
                          <div className="text-right">
                            <p className="text-2xl font-bold text-gray-900">{money(payment.amount_due)}</p>
                            <p className="text-xs text-gray-400">Rent payment</p>
                          </div>
                          <button
                            onClick={() => handleApprove(payment.id)}
                            disabled={isApproving}
                            className="flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 disabled:opacity-60 text-white text-sm font-semibold rounded-lg transition-colors"
                          >
                            {isApproving
                              ? <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              : <CheckCircle2 className="h-4 w-4" />}
                            {isApproving ? 'Approving…' : 'Approve Payment'}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </>
      )}

      {/* ── TAB: Payment History ── */}
      {tab === 'history' && (
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
          {/* Toolbar */}
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-3 flex-wrap">
            <h2 className="font-bold text-gray-900">
              All Payment Records
              {propFilter !== 'all' && (
                <span className="ml-2 text-sm font-normal text-gray-500">— {propFilter}</span>
              )}
            </h2>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-gray-400" />
              <div className="relative">
                <select
                  value={propFilter}
                  onChange={e => setPropFilter(e.target.value)}
                  className="appearance-none pl-3 pr-8 py-1.5 text-sm border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-orange-400 cursor-pointer"
                >
                  <option value="all">All Properties</option>
                  {properties.map(name => (
                    <option key={name} value={name}>{name}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-20">
              <div className="h-8 w-8 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
                  <tr>
                    <th className="px-6 py-3 font-medium">Invoice</th>
                    <th className="px-6 py-3 font-medium">Property</th>
                    <th className="px-6 py-3 font-medium">Tenant</th>
                    <th className="px-6 py-3 font-medium">Due Date</th>
                    <th className="px-6 py-3 font-medium">Amount Due</th>
                    <th className="px-6 py-3 font-medium">Amount Paid</th>
                    <th className="px-6 py-3 font-medium">Paid On</th>
                    <th className="px-6 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredHistory.length > 0 ? filteredHistory.map(payment => {
                    const cfg      = STATUS_CFG[payment.status] || STATUS_CFG.Pending;
                    const Icon     = cfg.icon;
                    const property = payment.leases?.properties;
                    const tenant   = payment.users;
                    return (
                      <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                        <td className="px-6 py-4 font-medium text-orange-600">
                          #INV-{String(payment.id).padStart(4, '0')}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-1.5 text-gray-700">
                            <Building2 className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                            {property?.title || '—'}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {tenant ? `${tenant.first_name} ${tenant.last_name}` : '—'}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {format(new Date(payment.due_date), 'MMM d, yyyy')}
                        </td>
                        <td className="px-6 py-4 font-semibold text-gray-900">
                          {money(payment.amount_due)}
                        </td>
                        <td className="px-6 py-4 text-gray-600">
                          {Number(payment.amount_paid) > 0
                            ? money(payment.amount_paid)
                            : <span className="text-gray-300">—</span>}
                        </td>
                        <td className="px-6 py-4 text-gray-500 text-xs">
                          {payment.paid_at
                            ? format(new Date(payment.paid_at), 'MMM d, yyyy')
                            : <span className="text-gray-300">—</span>}
                        </td>
                        <td className="px-6 py-4">
                          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
                            <Icon className="h-3.5 w-3.5" />
                            {cfg.label}
                          </span>
                        </td>
                      </tr>
                    );
                  }) : (
                    <tr>
                      <td colSpan={8} className="px-6 py-16 text-center">
                        <DollarSign className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                        <p className="text-gray-500 font-medium">
                          {propFilter === 'all' ? 'No payment records found.' : `No records for "${propFilter}".`}
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {/* Per-property totals footer */}
          {filteredHistory.length > 0 && (
            <div className="px-6 py-3 bg-gray-50 border-t border-gray-200 flex flex-wrap gap-6 text-sm">
              <span className="text-gray-500">
                Showing <strong>{filteredHistory.length}</strong> record{filteredHistory.length !== 1 ? 's' : ''}
              </span>
              <span className="text-gray-500">
                Total collected:&nbsp;
                <strong className="text-green-700">
                  {money(filteredHistory.filter(p => p.status === 'Paid').reduce((s, p) => s + Number(p.amount_paid || 0), 0))}
                </strong>
              </span>
              <span className="text-gray-500">
                Outstanding:&nbsp;
                <strong className="text-red-600">
                  {money(filteredHistory.filter(p => p.status !== 'Paid').reduce((s, p) => s + Number(p.amount_due), 0))}
                </strong>
              </span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
