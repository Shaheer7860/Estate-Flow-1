'use client';

import { useState, useEffect, useCallback } from 'react';
import { Plus, Search, Filter, MoreHorizontal, DollarSign, Download, ArrowUpRight, ArrowDownRight, X, BookOpen, TrendingUp, AlertTriangle } from 'lucide-react';
import { format } from 'date-fns';

const TYPE_COLORS = {
  Asset:     'bg-blue-50 text-blue-700 border-blue-200',
  Liability: 'bg-orange-50 text-orange-700 border-orange-200',
  Equity:    'bg-purple-50 text-purple-700 border-purple-200',
  Revenue:   'bg-green-50 text-green-700 border-green-200',
  Expense:   'bg-red-50 text-red-700 border-red-200',
};

function TrialBalanceTab() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [seeding, setSeeding] = useState(false);
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');

  const fetchTrialBalance = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams();
      if (from) params.set('from', from);
      if (to)   params.set('to', to);
      const res = await fetch(`/api/admin/financials/trial-balance?${params}`);
      const d = await res.json();
      setData(d);
    } catch { setData(null); }
    finally { setLoading(false); }
  }, [from, to]);

  useEffect(() => { fetchTrialBalance(); }, [fetchTrialBalance]);

  const seedAccounts = async () => {
    setSeeding(true);
    try {
      await fetch('/api/admin/financials/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ seed: true }),
      });
      fetchTrialBalance();
    } finally { setSeeding(false); }
  };

  const isBalanced = data && Math.abs(data.totals.total_debits - data.totals.total_credits) < 0.01;

  return (
    <div className="space-y-5">
      {/* Controls */}
      <div className="flex flex-wrap items-end gap-3">
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">From</label>
          <input type="date" value={from} onChange={e => setFrom(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1">To</label>
          <input type="date" value={to} onChange={e => setTo(e.target.value)}
            className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <button onClick={fetchTrialBalance}
          className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          Refresh
        </button>
        {data?.rows?.length === 0 && (
          <button onClick={seedAccounts} disabled={seeding}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors flex items-center gap-1.5">
            {seeding ? 'Seeding...' : '+ Seed Default Accounts'}
          </button>
        )}
      </div>

      {/* Balance indicator */}
      {data && data.rows.length > 0 && (
        <div className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-sm font-medium ${
          isBalanced ? 'bg-green-50 border-green-200 text-green-700' : 'bg-red-50 border-red-200 text-red-700'
        }`}>
          {isBalanced
            ? <><TrendingUp className="h-4 w-4" /> Trial balance is balanced — total debits equal total credits.</>
            : <><AlertTriangle className="h-4 w-4" /> Out of balance — debits and credits do not match. Check your entries.</>
          }
        </div>
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
              <tr>
                <th className="px-5 py-3">Code</th>
                <th className="px-5 py-3">Account Name</th>
                <th className="px-5 py-3">Type</th>
                <th className="px-5 py-3 text-right">Total Debits</th>
                <th className="px-5 py-3 text-right">Total Credits</th>
                <th className="px-5 py-3 text-right">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                <tr><td colSpan={6} className="py-14 text-center">
                  <div className="h-7 w-7 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto" />
                </td></tr>
              ) : !data || data.rows.length === 0 ? (
                <tr><td colSpan={6} className="py-14 text-center">
                  <BookOpen className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                  <p className="text-gray-500 text-sm">No ledger accounts found.</p>
                  <p className="text-gray-400 text-xs mt-1">Click &quot;Seed Default Accounts&quot; to initialise the chart of accounts.</p>
                </td></tr>
              ) : data.rows.map(row => (
                <tr key={row.id} className="hover:bg-gray-50">
                  <td className="px-5 py-3 font-mono text-xs text-gray-500">{row.code}</td>
                  <td className="px-5 py-3 font-medium text-gray-900">{row.name}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border ${TYPE_COLORS[row.account_type] || ''}`}>
                      {row.account_type}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right text-gray-700">PKR {row.total_debits.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className="px-5 py-3 text-right text-gray-700">PKR {row.total_credits.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className={`px-5 py-3 text-right font-semibold ${row.balance >= 0 ? 'text-gray-900' : 'text-red-600'}`}>
                    {row.balance < 0 ? '-' : ''}PKR {Math.abs(row.balance).toLocaleString(undefined, { minimumFractionDigits: 2 })}
                  </td>
                </tr>
              ))}
            </tbody>
            {data && data.rows.length > 0 && (
              <tfoot className="border-t-2 border-gray-300 bg-gray-50 font-semibold text-sm">
                <tr>
                  <td colSpan={3} className="px-5 py-3 text-gray-700">Totals</td>
                  <td className="px-5 py-3 text-right text-gray-900">PKR {data.totals.total_debits.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className="px-5 py-3 text-right text-gray-900">PKR {data.totals.total_credits.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                  <td className="px-5 py-3 text-right text-gray-900">PKR {data.totals.net_balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}</td>
                </tr>
              </tfoot>
            )}
          </table>
        </div>
      </div>
    </div>
  );
}

export default function FinancialsPage() {
  const [activeTab, setActiveTab] = useState('payments');
  const [payments, setPayments] = useState([]);
  const [filteredPayments, setFilteredPayments] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showRecordPaymentModal, setShowRecordPaymentModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);
  const [paymentForm, setPaymentForm] = useState({
    lease_id: '',
    amount: '',
    due_date: '',
    payment_method: '',
    notes: ''
  });

  useEffect(() => {
    fetchPayments();
  }, []);

  useEffect(() => {
    // Filter payments based on search term
    if (searchTerm) {
      const filtered = payments.filter(payment => 
        payment.users?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.users?.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.leases?.properties?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        payment.id.toString().includes(searchTerm)
      );
      setFilteredPayments(filtered);
    } else {
      setFilteredPayments(payments);
    }
  }, [searchTerm, payments]);

  const fetchPayments = async () => {
    try {
      const response = await fetch('/api/payments');
      const data = await response.json();
      setPayments(data);
      setFilteredPayments(data);
    } catch (error) {
      console.error('Failed to fetch payments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    if (filteredPayments.length === 0) {
      alert('No payment data to export');
      return;
    }

    setIsExporting(true);
    
    try {
      // Create CSV data from filtered payments
      const csvData = [
        ['Invoice ID', 'Tenant Name', 'Property', 'Amount Due', 'Amount Paid', 'Due Date', 'Status', 'Payment Method'],
        ...filteredPayments.map(payment => [
          `#INV-${payment.id.toString().padStart(4, '0')}`,
          `${payment.users?.first_name || ''} ${payment.users?.last_name || ''}`,
          payment.leases?.properties?.title || '',
          payment.amount_due || 0,
          payment.amount_paid || 0,
          payment.due_date ? new Date(payment.due_date).toLocaleDateString() : '',
          payment.status?.replace('_', ' ') || '',
          payment.payment_method || 'N/A'
        ])
      ];

      // Convert to CSV string
      const csvString = csvData.map(row => 
        row.map(field => `"${field}"`).join(',')
      ).join('\n');

      // Create blob and download
      const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `payments_export_${new Date().toISOString().split('T')[0]}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Show success message
      alert(`Successfully exported ${filteredPayments.length} payment records to CSV file!`);
    } catch (error) {
      console.error('Export failed:', error);
      alert('Export failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleRecordPayment = async () => {
    if (!paymentForm.lease_id || !paymentForm.amount || !paymentForm.due_date) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      const response = await fetch('/api/payments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          lease_id: parseInt(paymentForm.lease_id),
          amount_due: parseFloat(paymentForm.amount),
          due_date: paymentForm.due_date,
          payment_method: paymentForm.payment_method,
          notes: paymentForm.notes
        })
      });

      if (response.ok) {
        setShowRecordPaymentModal(false);
        setPaymentForm({
          lease_id: '',
          amount: '',
          due_date: '',
          payment_method: '',
          notes: ''
        });
        fetchPayments(); // Refresh the list
        alert('Payment recorded successfully!');
      } else {
        alert('Failed to record payment');
      }
    } catch (error) {
      console.error('Failed to record payment:', error);
      alert('Failed to record payment');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid': return 'bg-green-50 text-green-700 border-green-200';
      case 'Pending': return 'bg-yellow-50 text-yellow-700 border-yellow-200';
      case 'Overdue': return 'bg-red-50 text-red-700 border-red-200';
      case 'Partially_Paid': return 'bg-blue-50 text-blue-700 border-blue-200';
      default: return 'bg-gray-50 text-gray-700 border-gray-200';
    }
  };

  const totalCollected = payments.filter(p => p.status === 'Paid').reduce((acc, curr) => acc + Number(curr.amount_paid || 0), 0);
  const totalPending = payments.filter(p => p.status === 'Pending').reduce((acc, curr) => acc + Number(curr.amount_due), 0);
  const totalOverdue = payments.filter(p => p.status === 'Overdue').reduce((acc, curr) => acc + (Number(curr.amount_due) - Number(curr.amount_paid || 0)), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Financials</h1>
          <p className="text-gray-500 mt-1">Manage rent payments, expenses, and financial reporting.</p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <button 
              onClick={handleExport}
              disabled={isExporting || filteredPayments.length === 0}
              className="flex items-center gap-2 bg-white border border-gray-300 text-gray-700 hover:bg-gray-50 px-4 py-2 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              title={`Export ${filteredPayments.length} payment records to CSV`}
            >
              <Download className={`h-5 w-5 ${isExporting ? 'animate-spin' : ''}`} />
              {isExporting ? 'Exporting...' : 'Export'}
            </button>
            {filteredPayments.length > 0 && (
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                {filteredPayments.length}
              </span>
            )}
          </div>
          <button 
            onClick={() => setShowRecordPaymentModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
          >
            <Plus className="h-5 w-5" />
            Record Payment
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl w-fit">
        {[
          { key: 'payments',      label: 'Payments' },
          { key: 'trial-balance', label: 'Trial Balance' },
        ].map(tab => (
          <button key={tab.key} onClick={() => setActiveTab(tab.key)}
            className={`px-5 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === tab.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500 hover:text-gray-700'
            }`}>
            {tab.label}
          </button>
        ))}
      </div>

      {activeTab === 'trial-balance' && <TrialBalanceTab />}

      {activeTab === 'payments' && <>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Collected (This Month)</h3>
            <div className="bg-green-100 p-2 rounded-lg text-green-600">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold text-gray-900">PKR {totalCollected.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <span className="flex items-center text-sm font-medium text-green-600">
              <ArrowUpRight className="h-4 w-4 mr-0.5" /> 12.5%
            </span>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Pending Receivables</h3>
            <div className="bg-yellow-100 p-2 rounded-lg text-yellow-600">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold text-gray-900">PKR {totalPending.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-gray-500">Overdue Payments</h3>
            <div className="bg-red-100 p-2 rounded-lg text-red-600">
              <DollarSign className="h-5 w-5" />
            </div>
          </div>
          <div className="flex items-end justify-between">
            <p className="text-3xl font-bold text-gray-900">PKR {totalOverdue.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</p>
            <span className="flex items-center text-sm font-medium text-red-600">
              <ArrowDownRight className="h-4 w-4 mr-0.5" /> 4.2%
            </span>
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-gray-200 flex flex-col sm:flex-row justify-between gap-4">
          <div className="relative max-w-md w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg leading-5 bg-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent sm:text-sm"
              placeholder="Search by tenant, property, or invoice ID..."
            />
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors">
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Invoice ID</th>
                <th className="px-6 py-4">Tenant & Property</th>
                <th className="px-6 py-4">Amount Due</th>
                <th className="px-6 py-4">Due Date</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    </div>
                  </td>
                </tr>
              ) : filteredPayments.length > 0 ? (
                filteredPayments.map((payment) => (
                  <tr key={payment.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-medium text-blue-600">
                      #INV-{payment.id.toString().padStart(4, '0')}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">{payment.users?.first_name} {payment.users?.last_name}</span>
                        <span className="text-xs text-gray-500">{payment.leases?.properties?.title}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex flex-col">
                        <span className="font-medium text-gray-900">PKR {Number(payment.amount_due).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        {Number(payment.amount_paid) > 0 && payment.status !== 'Paid' && (
                          <span className="text-xs text-gray-500">Paid: PKR {Number(payment.amount_paid).toLocaleString(undefined, { minimumFractionDigits: 2 })}</span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-gray-500">
                      {format(new Date(payment.due_date), 'MMM d, yyyy')}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusColor(payment.status)}`}>
                        {payment.status.replace('_', ' ')}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                        <MoreHorizontal className="h-5 w-5" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <DollarSign className="h-12 w-12 text-gray-300 mb-3" />
                      <p className="text-lg font-medium text-gray-900">No financial records found</p>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Payment Modal */}
      {showRecordPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Record Payment</h3>
              <button 
                onClick={() => setShowRecordPaymentModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Lease ID</label>
                <input
                  type="number"
                  value={paymentForm.lease_id}
                  onChange={(e) => setPaymentForm(prev => ({ ...prev, lease_id: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter lease ID"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Amount Due</label>
                <input
                  type="number"
                  step="0.01"
                  value={paymentForm.amount}
                  onChange={(e) => setPaymentForm(prev => ({ ...prev, amount: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter amount"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                <input
                  type="date"
                  value={paymentForm.due_date}
                  onChange={(e) => setPaymentForm(prev => ({ ...prev, due_date: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                <select
                  value={paymentForm.payment_method}
                  onChange={(e) => setPaymentForm(prev => ({ ...prev, payment_method: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select payment method</option>
                  <option value="Bank Transfer">Bank Transfer</option>
                  <option value="Credit Card">Credit Card</option>
                  <option value="Cash">Cash</option>
                  <option value="Check">Check</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Notes (Optional)</label>
                <textarea
                  value={paymentForm.notes}
                  onChange={(e) => setPaymentForm(prev => ({ ...prev, notes: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  rows={3}
                  placeholder="Add any notes..."
                />
              </div>
            </div>
            
            <div className="flex gap-3 justify-end mt-6">
              <button 
                onClick={() => setShowRecordPaymentModal(false)}
                className="px-4 py-2 text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={handleRecordPayment}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Record Payment
              </button>
            </div>
          </div>
        </div>
      )}
      </>}
    </div>
  );
}
