'use client';

import { useEffect, useState, useCallback } from 'react';
import {
  DollarSign, Calendar, CheckCircle2, Clock, AlertCircle,
  XCircle, Zap, CreditCard, ChevronRight, Hourglass,
} from 'lucide-react';
import { format } from 'date-fns';
import { getSession } from '@/lib/session';

const statusConfig = {
  Paid:                   { icon: CheckCircle2, color: 'text-green-600',  bg: 'bg-green-50',   border: 'border-green-200',   label: 'Paid' },
  Pending:                { icon: Clock,        color: 'text-yellow-600', bg: 'bg-yellow-50',  border: 'border-yellow-200',  label: 'Pending' },
  Partially_Paid:         { icon: AlertCircle,  color: 'text-blue-600',   bg: 'bg-blue-50',    border: 'border-blue-200',    label: 'Partially Paid' },
  Overdue:                { icon: XCircle,      color: 'text-red-600',    bg: 'bg-red-50',     border: 'border-red-200',     label: 'Overdue' },
  Pending_Owner_Approval: { icon: Hourglass,    color: 'text-amber-600',  bg: 'bg-amber-50',   border: 'border-amber-200',   label: 'Awaiting Owner' },
};

const money = n => `PKR ${Number(n).toLocaleString(undefined, { minimumFractionDigits: 2 })}`;

export default function TenantPaymentsPage() {
  const [payments,        setPayments]        = useState(undefined);
  const [paymentMethods,  setPaymentMethods]  = useState([]);
  const [showAll,         setShowAll]         = useState(false);
  const [payingId,        setPayingId]        = useState(null);
  const [payError,        setPayError]        = useState('');
  const [paySuccess,      setPaySuccess]      = useState('');
  const [selectedMethod,  setSelectedMethod]  = useState({});
  const [session,         setSession]         = useState(null);

  const fetchPayments = useCallback((uid) => {
    fetch(`/api/payments?payer_id=${uid}`)
      .then(r => r.json())
      .then(d => setPayments(Array.isArray(d) ? d : []))
      .catch(() => setPayments([]));
  }, []);

  useEffect(() => {
    const s = getSession();
    if (!s?.id) return;
    setSession(s);
    fetchPayments(s.id);
    fetch(`/api/payment-methods?user_id=${s.id}`)
      .then(r => r.json())
      .then(d => setPaymentMethods(Array.isArray(d) ? d : []))
      .catch(() => {});
  }, [fetchPayments]);

  async function handlePay(payment) {
    setPayError('');
    setPaySuccess('');
    setPayingId(payment.id);
    const methodId = selectedMethod[payment.id] || paymentMethods[0]?.id || null;
    try {
      const res = await fetch(`/api/payments/${payment.id}`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ action: 'pay', payment_method_id: methodId }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Payment failed.');
      setPaySuccess(`Payment for #INV-${String(payment.id).padStart(4, '0')} submitted! Awaiting owner approval.`);
      fetchPayments(session.id);
    } catch (err) {
      setPayError(err.message);
    } finally {
      setPayingId(null);
    }
  }

  if (payments === undefined) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  const now           = new Date();
  const currentMonth  = now.getMonth();
  const currentYear   = now.getFullYear();

  const displayed = showAll
    ? payments
    : payments.filter(p => {
        const d = new Date(p.due_date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      });

  const totalDue     = displayed.filter(p => !['Paid'].includes(p.status)).reduce((s, p) => s + Number(p.amount_due), 0);
  const totalPaid    = payments.filter(p => p.status === 'Paid').reduce((s, p) => s + Number(p.amount_paid || 0), 0);
  const overdueCount = payments.filter(p => p.status === 'Overdue').length;

  const monthLabel = now.toLocaleDateString('en-PK', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Payments & Billing</h1>
          <p className="text-gray-500 mt-1">Track your rent payments and outstanding balances.</p>
        </div>
        {paymentMethods.length === 0 && (
          <a href="/tenant/payment-methods"
            className="flex items-center gap-2 text-sm text-emerald-600 font-medium hover:underline">
            <CreditCard className="h-4 w-4" /> Add a payment method
          </a>
        )}
      </div>

      {paySuccess && (
        <div className="flex items-start gap-3 p-4 bg-green-50 border border-green-200 rounded-xl text-green-800 text-sm">
          <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5" />
          {paySuccess}
        </div>
      )}
      {payError && (
        <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          <XCircle className="h-5 w-5 shrink-0 mt-0.5" />
          {payError}
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-yellow-100 p-2.5 rounded-lg"><DollarSign className="h-5 w-5 text-yellow-600" /></div>
            {overdueCount > 0 && (
              <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-red-100 text-red-700">
                {overdueCount} Overdue
              </span>
            )}
          </div>
          <p className="text-sm text-gray-500">Outstanding Balance</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{money(totalDue)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="bg-green-100 p-2.5 rounded-lg w-fit mb-3"><CheckCircle2 className="h-5 w-5 text-green-600" /></div>
          <p className="text-sm text-gray-500">Total Paid (All Time)</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{money(totalPaid)}</p>
        </div>
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
          <div className="bg-blue-100 p-2.5 rounded-lg w-fit mb-3"><Calendar className="h-5 w-5 text-blue-600" /></div>
          <p className="text-sm text-gray-500">Total Invoices</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{payments.length}</p>
        </div>
      </div>

      {/* Auto-charge info banner */}
      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl text-blue-800 text-sm">
        <Zap className="h-5 w-5 shrink-0 mt-0.5 text-blue-500" />
        <span>
          <strong>Auto-charge is active.</strong> Pending payments are automatically charged from your saved payment
          method on the due date. Overdue payments require a manual &quot;Pay Now&quot; action.
        </span>
      </div>

      {/* Payments Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="font-bold text-gray-900">
              {showAll ? 'All Payments' : `Payment History — ${monthLabel}`}
            </h2>
            {!showAll && (
              <p className="text-xs text-gray-400 mt-0.5">Showing current month only</p>
            )}
          </div>
          <button
            onClick={() => setShowAll(v => !v)}
            className="flex items-center gap-1.5 text-xs font-medium text-emerald-600 hover:text-emerald-700 border border-emerald-200 hover:border-emerald-300 bg-emerald-50 hover:bg-emerald-100 px-3 py-1.5 rounded-lg transition-colors"
          >
            {showAll ? 'Show Current Month' : 'Show All Months'}
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 font-medium">Invoice</th>
                <th className="px-6 py-3 font-medium">Property</th>
                <th className="px-6 py-3 font-medium">Due Date</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {displayed.length > 0 ? displayed.map((payment) => {
                const cfg        = statusConfig[payment.status] || statusConfig.Pending;
                const StatusIcon = cfg.icon;
                const isOverdue  = payment.status === 'Overdue';
                const isPending  = payment.status === 'Pending';
                const canPay     = isOverdue || isPending;
                const isPaying   = payingId === payment.id;
                const hasMethod  = paymentMethods.length > 0;

                return (
                  <tr key={payment.id} className={`transition-colors ${isOverdue ? 'bg-red-50/40 hover:bg-red-50' : 'hover:bg-gray-50'}`}>
                    <td className="px-6 py-4 font-medium text-blue-600">
                      #INV-{payment.id.toString().padStart(4, '0')}
                    </td>
                    <td className="px-6 py-4 text-gray-700">
                      {payment.leases?.properties?.title || '—'}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {format(new Date(payment.due_date), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-900">{money(payment.amount_due)}</p>
                      {Number(payment.amount_paid) > 0 && payment.status !== 'Paid' && (
                        <p className="text-xs text-gray-400">Paid: {money(payment.amount_paid)}</p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${cfg.bg} ${cfg.color} ${cfg.border}`}>
                        <StatusIcon className="h-3.5 w-3.5" />
                        {cfg.label}
                      </span>
                      {isPending && (
                        <p className="text-xs text-gray-400 mt-1 flex items-center gap-1">
                          <Zap className="h-3 w-3 text-blue-400" />
                          Auto-charge on due date
                        </p>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      {canPay && (
                        <div className="space-y-2 min-w-[160px]">
                          {hasMethod && paymentMethods.length > 1 && (
                            <select
                              value={selectedMethod[payment.id] || paymentMethods[0]?.id || ''}
                              onChange={e => setSelectedMethod(prev => ({ ...prev, [payment.id]: parseInt(e.target.value) }))}
                              className="w-full text-xs px-2 py-1.5 border border-gray-300 rounded-lg bg-white outline-none focus:ring-2 focus:ring-emerald-400"
                            >
                              {paymentMethods.map(m => (
                                <option key={m.id} value={m.id}>
                                  {m.provider} {m.card_last_four ? `••••${m.card_last_four}` : ''}
                                </option>
                              ))}
                            </select>
                          )}
                          {hasMethod ? (
                            <button
                              onClick={() => handlePay(payment)}
                              disabled={isPaying}
                              className={`w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-colors disabled:opacity-60 ${
                                isOverdue
                                  ? 'bg-red-600 hover:bg-red-700 text-white'
                                  : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                              }`}
                            >
                              {isPaying ? (
                                <span className="h-3.5 w-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                              ) : (
                                <CreditCard className="h-3.5 w-3.5" />
                              )}
                              {isPaying ? 'Processing…' : isOverdue ? 'Pay Now' : 'Pay Early'}
                            </button>
                          ) : (
                            <a href="/tenant/payment-methods"
                              className="w-full flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-50 transition-colors">
                              <CreditCard className="h-3.5 w-3.5" /> Add Card First
                            </a>
                          )}
                        </div>
                      )}
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <DollarSign className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500 font-medium">
                      {showAll ? 'No payment records found.' : `No payments for ${monthLabel}.`}
                    </p>
                    {!showAll && (
                      <button onClick={() => setShowAll(true)}
                        className="mt-2 text-sm text-emerald-600 hover:underline">
                        View all months
                      </button>
                    )}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
