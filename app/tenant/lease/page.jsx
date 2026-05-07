'use client';

import { useEffect, useState } from 'react';
import { FileText, Calendar, DollarSign, Shield, ExternalLink, Building2, MapPin } from 'lucide-react';
import Link from 'next/link';
import { format } from 'date-fns';
import { getSession } from '@/lib/session';

export default function TenantLeasePage() {
  const [lease, setLease] = useState(undefined);

  useEffect(() => {
    const session = getSession();
    if (!session?.id) return;
    fetch(`/api/tenant/lease?tenantId=${session.id}`)
      .then(r => r.json())
      .then(d => setLease(d.lease ?? null))
      .catch(() => setLease(null));
  }, []);

  if (lease === undefined) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="h-8 w-8 border-2 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin" />
      </div>
    );
  }

  const daysRemaining = lease
    ? Math.ceil((new Date(lease.end_date) - new Date()) / (1000 * 60 * 60 * 24))
    : null;

  const leaseProgress = lease
    ? Math.min(100, Math.max(0, Math.round(
        ((new Date() - new Date(lease.start_date)) /
        (new Date(lease.end_date) - new Date(lease.start_date))) * 100
      )))
    : 0;

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">My Lease</h1>
        <p className="text-gray-500 mt-1">View your current lease agreement and terms.</p>
      </div>

      {lease ? (
        <>
          {/* Status Banner */}
          <div className="bg-gradient-to-r from-emerald-500 to-teal-600 rounded-2xl p-6 text-white">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-emerald-100 text-sm font-medium uppercase tracking-wider">Active Lease</span>
                <h2 className="text-2xl font-bold mt-1">{lease.properties?.title}</h2>
                <div className="flex items-center gap-1.5 mt-2 text-emerald-100">
                  <MapPin className="h-4 w-4" />
                  <span className="text-sm">{lease.properties?.street_address}, {lease.properties?.city}, {lease.properties?.state}</span>
                </div>
              </div>
              <div className="text-right shrink-0">
                <span className="text-emerald-100 text-sm">Monthly Rent</span>
                <p className="text-3xl font-extrabold">PKR {Number(lease.monthly_rent).toLocaleString()}</p>
                <span className="text-emerald-200 text-sm">per month</span>
              </div>
            </div>

            {/* Progress bar */}
            <div className="mt-5">
              <div className="flex justify-between text-xs text-emerald-200 mb-1.5">
                <span>Lease Start: {format(new Date(lease.start_date), 'MMM d, yyyy')}</span>
                <span>{leaseProgress}% Complete</span>
                <span>Lease End: {format(new Date(lease.end_date), 'MMM d, yyyy')}</span>
              </div>
              <div className="w-full bg-emerald-400/30 rounded-full h-2">
                <div className="bg-white rounded-full h-2 transition-all" style={{ width: `${leaseProgress}%` }} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Lease Details */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <Calendar className="h-5 w-5 text-emerald-600" />
                Lease Terms
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Lease Status', value: <span className="px-2.5 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">{lease.status}</span> },
                  { label: 'Start Date', value: format(new Date(lease.start_date), 'MMMM d, yyyy') },
                  { label: 'End Date', value: format(new Date(lease.end_date), 'MMMM d, yyyy') },
                  { label: 'Days Remaining', value: daysRemaining !== null ? `${daysRemaining > 0 ? daysRemaining : 0} days` : '—' },
                  { label: 'Property Type', value: lease.properties?.property_types?.name || '—' },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-500">{label}</span>
                    <span className="text-sm font-medium text-gray-900">{value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Financial Summary */}
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-4 flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-blue-600" />
                Financial Terms
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Monthly Rent', value: `PKR ${Number(lease.monthly_rent).toLocaleString()}` },
                  { label: 'Security Deposit', value: `PKR ${Number(lease.security_deposit).toLocaleString()}` },
                  { label: 'Annual Total', value: `PKR ${(Number(lease.monthly_rent) * 12).toLocaleString()}` },
                ].map(({ label, value }) => (
                  <div key={label} className="flex justify-between items-center py-2 border-b border-gray-50 last:border-0">
                    <span className="text-sm text-gray-500">{label}</span>
                    <span className="text-sm font-bold text-gray-900">{value}</span>
                  </div>
                ))}
              </div>

              <div className="mt-4 p-3 bg-blue-50 rounded-xl border border-blue-100 flex items-start gap-2.5">
                <Shield className="h-5 w-5 text-blue-600 shrink-0 mt-0.5" />
                <p className="text-xs text-blue-700">Your security deposit of <strong>PKR {Number(lease.security_deposit).toLocaleString()}</strong> is held and refundable upon lease end subject to property inspection.</p>
              </div>
            </div>
          </div>

          {/* Contract Download */}
          {lease.contract_url && (
            <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-6">
              <h3 className="font-bold text-gray-900 mb-3 flex items-center gap-2">
                <FileText className="h-5 w-5 text-purple-600" />
                Lease Document
              </h3>
              <a
                href={lease.contract_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-medium text-sm transition-colors"
              >
                <ExternalLink className="h-4 w-4" />
                View Lease Contract
              </a>
            </div>
          )}
        </>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-12 text-center">
          <Building2 className="h-12 w-12 text-gray-300 mx-auto mb-3" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Active Lease</h3>
          <p className="text-gray-500 text-sm max-w-sm mx-auto">You don't have an active lease at this time. Contact your property manager for more information.</p>
          <Link href="/properties" className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg font-medium text-sm transition-colors">
            Browse Properties
          </Link>
        </div>
      )}
    </div>
  );
}
