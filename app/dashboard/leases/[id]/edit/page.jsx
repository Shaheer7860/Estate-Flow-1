'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, FileText, Save, Mail, CheckCircle2 } from 'lucide-react';
import { format } from 'date-fns';

export default function EditLeasePage() {
  const { id } = useParams();
  const router = useRouter();

  const [lease,        setLease]        = useState(null);
  const [loading,      setLoading]      = useState(true);
  const [saving,       setSaving]       = useState(false);
  const [emailing,     setEmailing]     = useState(false);
  const [success,      setSuccess]      = useState('');
  const [error,        setError]        = useState('');
  const [status,       setStatus]       = useState('');
  const [monthlyRent,  setMonthlyRent]  = useState('');
  const [endDate,      setEndDate]      = useState('');

  useEffect(() => {
    if (!id) return;
    fetch(`/api/leases/${id}`)
      .then(r => r.json())
      .then(data => {
        if (data.error) { setError(data.error); return; }
        setLease(data);
        setStatus(data.status);
        setMonthlyRent(data.monthly_rent);
        setEndDate(data.end_date ? format(new Date(data.end_date), 'yyyy-MM-dd') : '');
      })
      .catch(() => setError('Failed to load lease.'))
      .finally(() => setLoading(false));
  }, [id]);

  async function handleSave(e) {
    e.preventDefault();
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      const res  = await fetch(`/api/leases/${id}`, {
        method:  'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ status, monthly_rent: monthlyRent, end_date: endDate }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Update failed.');
      setSuccess('Lease updated successfully.');
      setLease(prev => ({ ...prev, ...data }));
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  async function handleSendEmail() {
    setEmailing(true);
    setError('');
    setSuccess('');
    try {
      const res  = await fetch(`/api/leases/${id}/email`, { method: 'POST' });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to send email.');
      setSuccess('Lease agreement emailed to tenant.');
    } catch (err) {
      setError(err.message);
    } finally {
      setEmailing(false);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="h-8 w-8 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
      </div>
    );
  }

  if (!lease && !loading) {
    return (
      <div className="text-center py-20 text-gray-500">
        Lease not found. <Link href="/dashboard/leases" className="text-blue-600 underline">Back to leases</Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <Link href="/dashboard/leases" className="p-2 bg-white border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
          <ArrowLeft className="h-5 w-5 text-gray-600" />
        </Link>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Edit Lease #{id}</h1>
          <p className="text-gray-500 mt-0.5 text-sm">
            {lease?.properties?.title} — {lease?.users?.first_name} {lease?.users?.last_name}
          </p>
        </div>
      </div>

      {error   && <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-xl text-sm">{error}</div>}
      {success && <div className="p-4 bg-green-50 border border-green-200 text-green-700 rounded-xl text-sm flex items-center gap-2"><CheckCircle2 className="h-4 w-4" />{success}</div>}

      <form onSubmit={handleSave} className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 space-y-5">
        <div className="flex items-center gap-2 pb-3 border-b border-gray-100">
          <FileText className="h-5 w-5 text-blue-600" />
          <h2 className="font-semibold text-gray-900">Lease Details</h2>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
          <select
            value={status}
            onChange={e => setStatus(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none bg-white"
          >
            <option value="Active">Active</option>
            <option value="Expired">Expired</option>
            <option value="Terminated">Terminated</option>
          </select>
          {(status === 'Terminated' || status === 'Expired') && (
            <p className="mt-1 text-xs text-amber-600">Setting this status will mark the property as Available again.</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Rent (PKR)</label>
          <input
            type="number"
            min="1"
            value={monthlyRent}
            onChange={e => setMonthlyRent(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">End Date</label>
          <input
            type="date"
            value={endDate}
            onChange={e => setEndDate(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <Link href="/dashboard/leases" className="flex-1 py-2.5 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors text-center">
            Cancel
          </Link>
          <button
            type="submit"
            disabled={saving}
            className="flex-1 py-2.5 bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors flex items-center justify-center gap-2"
          >
            {saving ? <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Save className="h-4 w-4" />}
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      </form>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-1">Send Lease Agreement</h2>
        <p className="text-sm text-gray-500 mb-4">
          Email the signed lease agreement PDF to <strong>{lease?.users?.email}</strong>.
        </p>
        <button
          type="button"
          onClick={handleSendEmail}
          disabled={emailing}
          className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-60 text-white rounded-lg text-sm font-medium transition-colors"
        >
          {emailing ? <div className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> : <Mail className="h-4 w-4" />}
          {emailing ? 'Sending…' : 'Email Lease to Tenant'}
        </button>
      </div>
    </div>
  );
}
