'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowLeft, User, Building2, Calendar, DollarSign, FileText, Mail, CheckCircle } from 'lucide-react';
import Link from 'next/link';

function CreateLeaseForm() {
  const searchParams = useSearchParams();
  const prefilledPropertyId = searchParams.get('property_id') || '';
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSendingEmail, setIsSendingEmail] = useState(false);
  const [error, setError] = useState('');
  const [successLease, setSuccessLease] = useState(null);
  const [emailResult, setEmailResult] = useState('');
  const [properties, setProperties] = useState([]);
  const [tenants, setTenants] = useState([]);

  useEffect(() => {
    async function loadDropdowns() {
      try {
        const [propRes, tenantRes] = await Promise.all([
          fetch('/api/properties?status=Available&limit=100').catch(() => null),
          fetch('/api/users?role=Tenant').catch(() => null),
        ]);
        if (propRes?.ok) { const d = await propRes.json(); setProperties(d.data || []); }
        if (tenantRes?.ok) setTenants(await tenantRes.json());
      } catch {}
    }
    loadDropdowns();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setIsSubmitting(true);
    setError('');
    const form = new FormData(e.currentTarget);
    try {
      const res = await fetch('/api/leases', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          property_id:      form.get('property_id'),
          tenant_id:        form.get('tenant_id'),
          start_date:       form.get('start_date'),
          end_date:         form.get('end_date'),
          monthly_rent:     form.get('monthly_rent'),
          security_deposit: form.get('security_deposit'),
          status:           form.get('status'),
        }),
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to create lease.');
      }
      const created = await res.json();
      setSuccessLease(created);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
      setIsSubmitting(false);
    }
  }

  async function handleSendEmail() {
    if (!successLease) return;
    setIsSendingEmail(true);
    setEmailResult('');
    try {
      const res = await fetch(`/api/leases/${successLease.id}/email`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send.');
      setEmailResult(data.message);
    } catch (err) {
      setEmailResult(`Error: ${err.message}`);
    } finally {
      setIsSendingEmail(false);
    }
  }

  if (successLease) {
    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-2xl border border-gray-200 shadow-sm p-10 text-center space-y-5">
          <div className="flex items-center justify-center">
            <div className="h-16 w-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="h-9 w-9 text-green-600" />
            </div>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Lease Created</h2>
            <p className="text-gray-500 mt-1 text-sm">Lease #{successLease.id} has been created and the property has been marked as <strong>Leased</strong>.</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-xl p-4 text-sm text-left space-y-1.5">
            <p><span className="text-gray-500">Lease ID:</span> <strong>#{successLease.id}</strong></p>
            <p><span className="text-gray-500">Monthly Rent:</span> <strong>PKR {Number(successLease.monthly_rent).toLocaleString()}</strong></p>
            <p><span className="text-gray-500">Status:</span> <strong>{successLease.status}</strong></p>
          </div>
          {emailResult && (
            <div className={`p-3 rounded-lg text-sm font-medium ${
              emailResult.startsWith('Error') ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-green-50 text-green-700 border border-green-200'
            }`}>
              {emailResult}
            </div>
          )}
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              onClick={handleSendEmail}
              disabled={isSendingEmail}
              className="flex items-center justify-center gap-2 px-6 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-lg font-medium transition-colors"
            >
              {isSendingEmail
                ? <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                : <Mail className="h-4 w-4" />}
              {isSendingEmail ? 'Sending...' : 'Send Agreement Email'}
            </button>
            <Link href="/dashboard/leases"
              className="flex items-center justify-center gap-2 px-6 py-2.5 border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
            >
              View All Leases
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-4">
        <Link 
          href="/dashboard/leases"
          className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Create New Lease</h1>
          <p className="text-gray-500 mt-1">Assign a tenant to a property and define lease terms.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">{error}</div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Parties */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Property Selection */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                <Building2 className="h-5 w-5 text-blue-600" />
                <h2 className="text-lg font-semibold text-gray-900">Property</h2>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Property *</label>
                <select 
                  name="property_id"
                  required
                  defaultValue={prefilledPropertyId}
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                >
                  <option value="">Choose an available property</option>
                  {properties.map(p => (
                    <option key={p.id} value={p.id}>{p.title}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tenant Selection */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 pb-2 border-b border-gray-100">
                <User className="h-5 w-5 text-indigo-600" />
                <h2 className="text-lg font-semibold text-gray-900">Tenant</h2>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Select Tenant *</label>
                <div className="flex gap-2">
                  <select 
                    name="tenant_id"
                    required
                    className="flex-1 px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">Choose an existing user</option>
                    {tenants.map(t => (
                      <option key={t.id} value={t.id}>{t.first_name} {t.last_name}</option>
                    ))}
                  </select>
                  <button type="button" className="px-4 py-2.5 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors whitespace-nowrap">
                    + New
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Lease Terms */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <Calendar className="h-5 w-5 text-orange-600" />
            <h2 className="text-lg font-semibold text-gray-900">Lease Terms</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Start Date *</label>
              <input 
                type="date" 
                name="start_date"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">End Date *</label>
              <input 
                type="date" 
                name="end_date"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
              <select 
                name="status"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all bg-white"
                defaultValue="Active"
              >
                <option value="Active">Active</option>
                <option value="Expired">Expired</option>
                <option value="Terminated">Terminated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Financials */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <DollarSign className="h-5 w-5 text-green-600" />
            <h2 className="text-lg font-semibold text-gray-900">Financial Details</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 text-xs font-medium">PKR</span>
                </div>
                <input 
                  type="number" 
                  name="monthly_rent"
                  required
                  min="0"
                  step="0.01"
                  className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Security Deposit *</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-gray-500 text-xs font-medium">PKR</span>
                </div>
                <input 
                  type="number" 
                  name="security_deposit"
                  required
                  min="0"
                  step="0.01"
                  className="w-full pl-12 pr-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
                  placeholder="0.00"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Documents */}
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm space-y-6">
          <div className="flex items-center gap-2 pb-4 border-b border-gray-100">
            <FileText className="h-5 w-5 text-purple-600" />
            <h2 className="text-lg font-semibold text-gray-900">Documents</h2>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Lease Contract / Agreement (Optional)</label>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 flex flex-col items-center justify-center text-center bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
              <FileText className="h-8 w-8 text-gray-400 mb-3" />
              <p className="text-sm font-medium text-gray-900">Click to upload contract document</p>
              <p className="text-xs text-gray-500 mt-1">PDF or DOCX (max. 10MB)</p>
            </div>
          </div>
        </div>

        {/* Form Actions */}
        <div className="flex items-center justify-end gap-4 pt-4 pb-10">
          <Link 
            href="/dashboard/leases"
            className="px-6 py-2.5 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
          >
            Cancel
          </Link>
          <button 
            type="submit"
            disabled={isSubmitting}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors disabled:opacity-70 flex items-center gap-2"
          >
            {isSubmitting ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Creating...
              </>
            ) : (
              'Create Lease'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

export default function CreateLeasePage() {
  return (
    <Suspense fallback={
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    }>
      <CreateLeaseForm />
    </Suspense>
  );
}
