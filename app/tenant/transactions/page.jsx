'use client';

import { useEffect, useState } from 'react';
import { Receipt, ArrowUpCircle, ArrowDownCircle, RefreshCcw, CheckCircle2, XCircle, Clock } from 'lucide-react';
import { format } from 'date-fns';
import { getSession } from '@/lib/session';

const typeConfig = {
  Credit:  { icon: ArrowUpCircle,   color: 'text-green-600',  bg: 'bg-green-50',  label: 'Credit' },
  Debit:   { icon: ArrowDownCircle, color: 'text-red-600',    bg: 'bg-red-50',    label: 'Debit' },
  Refund:  { icon: RefreshCcw,      color: 'text-blue-600',   bg: 'bg-blue-50',   label: 'Refund' },
};

const statusConfig = {
  Success: { icon: CheckCircle2, color: 'text-green-700', bg: 'bg-green-50 border-green-200' },
  Failed:  { icon: XCircle,      color: 'text-red-700',   bg: 'bg-red-50 border-red-200' },
  Pending: { icon: Clock,        color: 'text-yellow-700', bg: 'bg-yellow-50 border-yellow-200' },
};

export default function TransactionsPage() {
  const [transactions, setTransactions] = useState(undefined);

  useEffect(() => {
    const session = getSession();
    if (!session?.id) return;
    fetch(`/api/tenant/transactions?tenantId=${session.id}`)
      .then(r => r.json())
      .then(d => setTransactions(Array.isArray(d.transactions) ? d.transactions : []))
      .catch(() => setTransactions([]));
  }, []);

  if (transactions === undefined) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  const totalCredits = transactions.filter(t => t.transaction_type === 'Credit' && t.status === 'Success').reduce((s, t) => s + Number(t.amount), 0);
  const totalDebits  = transactions.filter(t => t.transaction_type === 'Debit'  && t.status === 'Success').reduce((s, t) => s + Number(t.amount), 0);
  const totalRefunds = transactions.filter(t => t.transaction_type === 'Refund' && t.status === 'Success').reduce((s, t) => s + Number(t.amount), 0);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Transaction History</h1>
        <p className="text-gray-500 mt-1">A full ledger of all your financial transactions.</p>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: 'Total Credits', value: totalCredits, icon: ArrowUpCircle, color: 'green' },
          { label: 'Total Debits', value: totalDebits, icon: ArrowDownCircle, color: 'red' },
          { label: 'Total Refunds', value: totalRefunds, icon: RefreshCcw, color: 'blue' },
        ].map(({ label, value, icon: Icon, color }) => (
          <div key={label} className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
            <div className={`bg-${color}-100 p-2.5 rounded-lg w-fit mb-3`}>
              <Icon className={`h-5 w-5 text-${color}-600`} />
            </div>
            <p className="text-sm text-gray-500">{label}</p>
            <p className="text-2xl font-bold text-gray-900 mt-1">PKR {value.toLocaleString(undefined, { minimumFractionDigits: 2 })}</p>
          </div>
        ))}
      </div>

      {/* Ledger Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-100 flex items-center gap-2">
          <Receipt className="h-5 w-5 text-gray-500" />
          <h2 className="font-bold text-gray-900">Ledger</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 font-medium">Reference</th>
                <th className="px-6 py-3 font-medium">Property</th>
                <th className="px-6 py-3 font-medium">Type</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {transactions.length > 0 ? transactions.map((txn) => {
                const typeCfg = typeConfig[txn.transaction_type] || typeConfig.Debit;
                const statusCfg = statusConfig[txn.status] || statusConfig.Pending;
                const TxnIcon = typeCfg.icon;
                const StatusIcon = statusCfg.icon;
                return (
                  <tr key={txn.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4">
                      <span className="font-mono text-xs text-gray-600 bg-gray-100 px-2 py-1 rounded">
                        {txn.transaction_reference || `TXN-${txn.id.toString().padStart(6, '0')}`}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-700">{txn.payments?.leases?.properties?.title || '—'}</td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${typeCfg.bg} ${typeCfg.color}`}>
                        <TxnIcon className="h-3.5 w-3.5" />
                        {typeCfg.label}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`font-bold ${txn.transaction_type === 'Credit' ? 'text-green-600' : txn.transaction_type === 'Refund' ? 'text-blue-600' : 'text-red-600'}`}>
                        {txn.transaction_type === 'Credit' || txn.transaction_type === 'Refund' ? '+' : '-'}PKR {Number(txn.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${statusCfg.bg} ${statusCfg.color}`}>
                        <StatusIcon className="h-3.5 w-3.5" />
                        {txn.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500 whitespace-nowrap">
                      {txn.timestamp ? format(new Date(txn.timestamp), 'MMM d, yyyy HH:mm') : '—'}
                    </td>
                  </tr>
                );
              }) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Receipt className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500">No transactions found.</p>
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
