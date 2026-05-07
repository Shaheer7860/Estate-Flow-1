'use client';

import { useState, useEffect } from 'react';
import { 
  Building2, 
  Users, 
  DollarSign, 
  ArrowUpRight, 
  ArrowDownRight,
  MoreVertical,
  Eye,
  Edit,
  Trash2
} from 'lucide-react';
import { RevenueChart, OccupancyChart } from '@/components/dashboard/charts/DashboardCharts';
import Link from 'next/link';

export default function DashboardPage() {
  const [stats, setStats] = useState({
    properties: 0,
    activeLeases: 0,
    revenue: 125000,
    recentLeases: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardStats();
  }, []);

  const fetchDashboardStats = async () => {
    try {
      const [propertiesRes, leasesRes, leasesDataRes] = await Promise.all([
        fetch('/api/properties'),
        fetch('/api/leases'),
        fetch('/api/leases?limit=5&recent=true')
      ]);

      const propertiesData = await propertiesRes.json();
      const leasesData = await leasesRes.json();
      const recentLeasesData = await leasesDataRes.json();

      setStats({
        properties: propertiesData.pagination?.totalRecords ?? propertiesData.data?.length ?? 0,
        activeLeases: leasesData.filter(l => l.status === 'Active').length,
        revenue: 125000, // Mocked for now
        recentLeases: recentLeasesData.slice(0, 5)
      });
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard Overview</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Welcome back. Here's what's happening with your properties today.</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* Total Properties */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="bg-blue-100 p-3 rounded-lg">
              <Building2 className="h-6 w-6 text-blue-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              12%
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Total Properties</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.properties}</p>
          </div>
        </div>

        {/* Active Leases */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="bg-indigo-100 p-3 rounded-lg">
              <Users className="h-6 w-6 text-indigo-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-green-600 bg-green-50 px-2 py-1 rounded-md">
              <ArrowUpRight className="h-4 w-4 mr-1" />
              8%
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Active Leases</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{stats.activeLeases}</p>
          </div>
        </div>

        {/* Total Revenue */}
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div className="bg-green-100 p-3 rounded-lg">
              <DollarSign className="h-6 w-6 text-green-600" />
            </div>
            <span className="flex items-center text-sm font-medium text-red-600 bg-red-50 px-2 py-1 rounded-md">
              <ArrowDownRight className="h-4 w-4 mr-1" />
              2%
            </span>
          </div>
          <div className="mt-4">
            <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">Monthly Revenue</h3>
            <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">${(stats.revenue / 1000).toFixed(1)}k</p>
          </div>
        </div>

      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Revenue Overview</h3>
          <RevenueChart />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Occupancy Rate</h3>
          <OccupancyChart />
        </div>
      </div>

      {/* Recent Activity Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm lg:col-span-2 overflow-hidden">
          <div className="px-6 py-5 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">Recent Leases</h3>
            <Link 
              href="/dashboard/leases"
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 dark:bg-gray-700/50 text-gray-500 dark:text-gray-400">
                <tr>
                  <th className="px-6 py-4 font-medium">Tenant</th>
                  <th className="px-6 py-4 font-medium">Property</th>
                  <th className="px-6 py-4 font-medium">Start Date</th>
                  <th className="px-6 py-4 font-medium">Status</th>
                  <th className="px-6 py-4 font-medium"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {stats.recentLeases.length > 0 ? (
                  stats.recentLeases.map((lease) => (
                    <tr key={lease.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/40">
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                        {lease.users.first_name} {lease.users.last_name}
                      </td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400">{lease.properties.title}</td>
                      <td className="px-6 py-4 text-gray-500 dark:text-gray-400">
                        {new Date(lease.start_date).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4">
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-400">
                          {lease.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex gap-1">
                          <Link 
                            href={`/dashboard/leases/${lease.id}`}
                            className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="View Lease"
                          >
                            <Eye className="h-4 w-4" />
                          </Link>
                          <Link 
                            href={`/dashboard/leases/${lease.id}/edit`}
                            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg transition-colors"
                            title="Edit Lease"
                          >
                            <Edit className="h-4 w-4" />
                          </Link>
                          <button 
                            className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Lease"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={5} className="px-6 py-8 text-center text-gray-500 dark:text-gray-400">
                      No recent leases found.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Quick Actions</h3>
          <div className="space-y-3">
            <Link 
              href="/dashboard/properties/create"
              className="w-full flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-950/30 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="bg-blue-100 p-2 rounded-md group-hover:bg-blue-200 transition-colors">
                  <Building2 className="h-5 w-5 text-blue-600" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Add New Property</span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-blue-600" />
            </Link>
            <Link 
              href="/dashboard/leases/create"
              className="w-full flex items-center justify-between p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-indigo-500 hover:bg-indigo-50 dark:hover:bg-indigo-950/30 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="bg-indigo-100 p-2 rounded-md group-hover:bg-indigo-200 transition-colors">
                  <Users className="h-5 w-5 text-indigo-600" />
                </div>
                <span className="font-medium text-gray-900 dark:text-white">Create Lease</span>
              </div>
              <ArrowUpRight className="h-4 w-4 text-gray-400 group-hover:text-indigo-600" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
