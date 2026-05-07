'use client';

import { useEffect, useState } from 'react';
import { FileText, DollarSign, CreditCard, ArrowRight, AlertTriangle, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { getSession } from '@/lib/session';

export default function TenantDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const session = getSession();
    if (!session?.id) return;
    fetch(`/api/tenant/dashboard?tenantId=${session.id}`)
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => { setError('Failed to load dashboard data.'); setLoading(false); });
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-64 text-red-600 text-sm">{error}</div>
    );
  }

  const { activeLease, pendingPayments, recentTransactions } = data ?? {};
  const session = getSession();

  const daysUntilLeaseEnd = activeLease
    ? Math.ceil((new Date(activeLease.end_date) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome back, {session?.first_name ?? 'Tenant'}</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Here's an overview of your tenancy status.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-emerald-100 p-2.5 rounded-lg"><FileText className="h-5 w-5 text-emerald-600" /></div>
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${activeLease ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
              {activeLease ? 'Active' : 'No Lease'}
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Current Lease</p>
          <p className="text-lg font-bold text-gray-900 dark:text-white truncate">{activeLease ? (activeLease.properties?.title ?? '—') : '—'}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-blue-100 p-2.5 rounded-lg"><DollarSign className="h-5 w-5 text-blue-600" /></div>
            {pendingPayments > 0 && <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">Action Needed</span>}
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Pending Payments</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">{pendingPayments}</p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-5 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <div className="bg-purple-100 p-2.5 rounded-lg"><CreditCard className="h-5 w-5 text-purple-600" /></div>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400 mb-1">Monthly Rent</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-white">
            {activeLease ? `PKR ${Number(activeLease.monthly_rent).toLocaleString()}` : '—'}
          </p>
        </div>
      </div>

      {/* Lease Alert */}
      {daysUntilLeaseEnd !== null && daysUntilLeaseEnd <= 60 && daysUntilLeaseEnd > 0 && (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-medium text-amber-900">Your lease expires in {daysUntilLeaseEnd} days</p>
            <p className="text-sm text-amber-700 mt-0.5">Contact your property manager to discuss renewal options.</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Lease Card */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <h2 className="font-bold text-gray-900 dark:text-white">Active Lease</h2>
            <Link href="/tenant/lease" className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1">
              View Details <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="p-5">
            {activeLease ? (
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Property</span>
                  <span className="font-medium text-gray-900 dark:text-white text-right max-w-[60%] truncate">{activeLease.properties?.title ?? '—'}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Location</span>
                  <span className="font-medium text-gray-900 dark:text-white">{activeLease.properties?.city}, {activeLease.properties?.state}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Start Date</span>
                  <span className="font-medium text-gray-900 dark:text-white">{new Date(activeLease.start_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">End Date</span>
                  <span className="font-medium text-gray-900 dark:text-white">{new Date(activeLease.end_date).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500 dark:text-gray-400">Monthly Rent</span>
                  <span className="font-bold text-emerald-600">PKR {Number(activeLease.monthly_rent).toLocaleString()}</span>
                </div>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400 text-sm text-center py-4">No active lease found.</p>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden">
          <div className="px-5 py-4 border-b border-gray-100 dark:border-gray-700">
            <h2 className="font-bold text-gray-900 dark:text-white">Quick Actions</h2>
          </div>
          <div className="p-4 space-y-2">
            {[
              { href: '/tenant/payments', icon: DollarSign, label: 'View Payments & Bills', color: 'blue' },
              { href: '/tenant/payment-methods', icon: CreditCard, label: 'Manage Payment Methods', color: 'purple' },
              { href: '/tenant/transactions', icon: CheckCircle2, label: 'View Transaction History', color: 'green' },
            ].map(({ href, icon: Icon, label, color }) => (
              <Link key={href} href={href}
                className={`flex items-center justify-between p-3.5 rounded-xl border border-gray-100 dark:border-gray-700 hover:border-${color}-200 hover:bg-${color}-50 transition-all group`}>
                <div className="flex items-center gap-3">
                  <div className={`bg-${color}-100 p-2 rounded-lg`}><Icon className={`h-4 w-4 text-${color}-600`} /></div>
                  <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{label}</span>
                </div>
                <ArrowRight className="h-4 w-4 text-gray-400 group-hover:text-gray-600" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
