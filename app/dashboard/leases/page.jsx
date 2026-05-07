'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Plus, Search, Filter, MoreHorizontal, FileText, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { format } from 'date-fns';

export default function LeasesManagementPage() {
  const [leases, setLeases] = useState([]);
  const [filteredLeases, setFilteredLeases] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeases();
  }, []);

  useEffect(() => {
    // Filter leases based on search term
    if (searchTerm) {
      const filtered = leases.filter(lease => 
        lease.users?.first_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lease.users?.last_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lease.properties?.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lease.id.toString().includes(searchTerm)
      );
      setFilteredLeases(filtered);
    } else {
      setFilteredLeases(leases);
    }
  }, [searchTerm, leases]);

  const fetchLeases = async () => {
    try {
      const response = await fetch('/api/leases');
      const data = await response.json();
      setLeases(data);
      setFilteredLeases(data);
    } catch (error) {
      console.error('Failed to fetch leases:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteLease = async (leaseId) => {
    if (!confirm('Are you sure you want to delete this lease? This action cannot be undone.')) {
      return;
    }

    try {
      const response = await fetch(`/api/leases/${leaseId}`, {
        method: 'DELETE'
      });

      if (response.ok) {
        fetchLeases(); // Refresh the list
      } else {
        alert('Failed to delete lease');
      }
    } catch (error) {
      console.error('Failed to delete lease:', error);
      alert('Failed to delete lease');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Leases & Tenants</h1>
          <p className="text-gray-500 mt-1">Manage active leases, upcoming renewals, and tenant details.</p>
        </div>
        <Link 
          href="/dashboard/leases/create"
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
        >
          <Plus className="h-5 w-5" />
          Create Lease
        </Link>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        {/* Toolbar */}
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
              placeholder="Search by tenant name, property, or lease ID..."
            />
          </div>
          <div className="flex gap-2">
            <button 
              onClick={() => setShowFilterModal(true)}
              className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 transition-colors"
            >
              <Filter className="h-4 w-4" />
              <span className="text-sm font-medium">Filter</span>
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-600 font-medium border-b border-gray-200">
              <tr>
                <th className="px-6 py-4">Tenant</th>
                <th className="px-6 py-4">Property</th>
                <th className="px-6 py-4">Term</th>
                <th className="px-6 py-4">Rent</th>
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
              ) : filteredLeases.length > 0 ? (
                filteredLeases.map((lease) => {
                  const isExpiringSoon = new Date(lease.end_date) <= new Date(new Date().setMonth(new Date().getMonth() + 2)) && lease.status === 'Active';
                  
                  return (
                    <tr key={lease.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="h-8 w-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs shrink-0">
                            {lease.users?.first_name?.[0]}{lease.users?.last_name?.[0]}
                          </div>
                          <div className="flex flex-col">
                            <span className="font-medium text-gray-900">{lease.users?.first_name} {lease.users?.last_name}</span>
                            <span className="text-xs text-gray-500">{lease.users?.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900 line-clamp-1">{lease.properties?.title}</span>
                          <span className="text-xs text-gray-500 line-clamp-1">{lease.properties?.city}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="text-gray-900">
                            {format(new Date(lease.start_date), 'MMM d, yyyy')} - {format(new Date(lease.end_date), 'MMM d, yyyy')}
                          </span>
                          {isExpiringSoon && (
                            <span className="text-xs text-orange-600 flex items-center gap-1 mt-0.5">
                              <AlertCircle className="h-3 w-3" />
                              Expiring soon
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex flex-col">
                          <span className="font-medium text-gray-900">PKR {Number(lease.monthly_rent).toLocaleString()} /mo</span>
                          <span className="text-xs text-gray-500">Dep: PKR {Number(lease.security_deposit).toLocaleString()}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border
                          ${lease.status === 'Active' ? 'bg-green-50 text-green-700 border-green-200' : ''}
                          ${lease.status === 'Terminated' ? 'bg-red-50 text-red-700 border-red-200' : ''}
                          ${lease.status === 'Expired' ? 'bg-gray-100 text-gray-700 border-gray-300' : ''}
                        `}>
                          {lease.status === 'Active' && <CheckCircle2 className="h-3 w-3" />}
                          {lease.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-end gap-2">
                          <Link 
                            href={`/dashboard/leases/${lease.id}/edit`}
                            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Edit Lease"
                          >
                            <FileText className="h-4 w-4" />
                          </Link>
                          <button 
                            onClick={() => handleDeleteLease(lease.id)}
                            className="p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Lease"
                          >
                            <MoreHorizontal className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <div className="flex flex-col items-center justify-center text-gray-500">
                      <FileText className="h-12 w-12 text-gray-300 mb-3" />
                      <p className="text-lg font-medium text-gray-900">No leases found</p>
                      <p className="mt-1">Create a new lease agreement to get started.</p>
                      <Link 
                        href="/dashboard/leases/create"
                        className="mt-4 flex items-center gap-2 bg-blue-50 text-blue-600 hover:bg-blue-100 px-4 py-2 rounded-lg font-medium transition-colors"
                      >
                        <Plus className="h-5 w-5" />
                        Create Lease
                      </Link>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
          <p className="text-sm text-gray-500">Showing <span className="font-medium text-gray-900">{filteredLeases.length}</span> results</p>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50">Previous</button>
            <button className="px-3 py-1.5 border border-gray-300 rounded-md text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50">Next</button>
          </div>
        </div>
      </div>

      {/* Filter Modal */}
      {showFilterModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Filter Leases</h3>
            <p className="text-sm text-gray-600 mb-4">Filter functionality coming soon!</p>
            <button 
              onClick={() => setShowFilterModal(false)}
              className="w-full px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
