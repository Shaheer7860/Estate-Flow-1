import { ShieldCheck, Search, Filter, User, Clock, Monitor } from 'lucide-react';
import prisma from '@/lib/prisma';
import { format } from 'date-fns';

async function getAuditLogs({ page = 1, action, entity_type } = {}) {
  try {
    const limit = 25;
    const offset = (page - 1) * limit;
    const where = {};
    if (action) where.action = { contains: action };
    if (entity_type) where.entity_type = entity_type;

    const [logs, total] = await Promise.all([
      prisma.audit_logs.findMany({
        where,
        skip: offset,
        take: limit,
        orderBy: { created_at: 'desc' },
        include: {
          users: { select: { first_name: true, last_name: true, email: true } },
        },
      }),
      prisma.audit_logs.count({ where }),
    ]);

    return { logs, total, totalPages: Math.ceil(total / limit) };
  } catch (error) {
    console.error('Failed to fetch audit logs:', error);
    return { logs: [], total: 0, totalPages: 0 };
  }
}

const actionColors = {
  CREATE:       'bg-green-50 text-green-700 border-green-200',
  APPROVED:     'bg-green-50 text-green-700 border-green-200',
  SUCCESS:      'bg-green-50 text-green-700 border-green-200',
  UPDATE:       'bg-blue-50 text-blue-700 border-blue-200',
  DELETE:       'bg-red-50 text-red-700 border-red-200',
  DELETED:      'bg-red-50 text-red-700 border-red-200',
  REJECTED:     'bg-red-50 text-red-700 border-red-200',
  FAILED:       'bg-orange-50 text-orange-700 border-orange-200',
  UNAUTHORIZED: 'bg-red-100 text-red-800 border-red-300',
  LOGIN:        'bg-purple-50 text-purple-700 border-purple-200',
  LOGOUT:       'bg-gray-100 text-gray-600 border-gray-300',
};

function getActionColor(action = '') {
  const upper = action.toUpperCase();
  for (const [key, cls] of Object.entries(actionColors)) {
    if (upper.includes(key)) return cls;
  }
  return 'bg-gray-100 text-gray-600 border-gray-300';
}

export default async function AuditLogsPage({ searchParams }) {
  const sp = await searchParams;
  const page = parseInt(sp?.page) || 1;
  const { logs, total, totalPages } = await getAuditLogs({
    page,
    action: sp?.action || '',
    entity_type: sp?.entity_type || '',
  });

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <ShieldCheck className="h-6 w-6 text-indigo-600" />
            System Audit Log
          </h1>
          <p className="text-gray-500 mt-1">Track all system actions, changes, and user activity.</p>
        </div>
        <div className="text-sm text-gray-500 bg-white border border-gray-200 px-3 py-1.5 rounded-lg">
          <span className="font-semibold text-gray-900">{total.toLocaleString()}</span> total entries
        </div>
      </div>

      {/* Filters */}
      <form method="GET" action="/dashboard/audit-logs" className="flex flex-wrap gap-3 items-center">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input name="action" defaultValue={sp?.action || ''} placeholder="Filter by action..."
            className="pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none w-48" />
        </div>
        <input name="entity_type" defaultValue={sp?.entity_type || ''} placeholder="Entity type..."
          className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 outline-none w-40" />
        <button type="submit"
          className="flex items-center gap-1.5 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors">
          <Filter className="h-4 w-4" /> Filter
        </button>
        {(sp?.action || sp?.entity_type) && (
          <a href="/dashboard/audit-logs" className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-600 text-sm font-medium rounded-lg transition-colors">
            Clear
          </a>
        )}
      </form>

      {/* Table */}
      <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 text-gray-500 font-medium border-b border-gray-200">
              <tr>
                <th className="px-5 py-3">Timestamp</th>
                <th className="px-5 py-3">User</th>
                <th className="px-5 py-3">Action</th>
                <th className="px-5 py-3">Entity</th>
                <th className="px-5 py-3">Record ID</th>
                <th className="px-5 py-3">IP Address</th>
                <th className="px-5 py-3">Changes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {logs.length > 0 ? logs.map((log) => (
                <tr key={log.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-5 py-3.5 whitespace-nowrap text-gray-500">
                    <div className="flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5 text-gray-400 shrink-0" />
                      <span className="text-xs">{log.created_at ? format(new Date(log.created_at), 'MMM d, yyyy HH:mm:ss') : '—'}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3.5">
                    {log.users ? (
                      <div className="flex items-center gap-2">
                        <div className="h-7 w-7 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-700 font-bold text-xs shrink-0">
                          {log.users.first_name?.[0]}{log.users.last_name?.[0]}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900 text-xs">{log.users.first_name} {log.users.last_name}</p>
                          <p className="text-gray-400 text-xs">{log.users.email}</p>
                        </div>
                      </div>
                    ) : (
                      <span className="flex items-center gap-1.5 text-gray-400 text-xs">
                        <User className="h-3.5 w-3.5" /> System
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-3.5">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold border ${getActionColor(log.action)}`}>
                      {log.action}
                    </span>
                  </td>
                  <td className="px-5 py-3.5 text-gray-700 text-xs font-medium">{log.entity_type || '—'}</td>
                  <td className="px-5 py-3.5">
                    {log.entity_id ? (
                      <span className="font-mono text-xs bg-gray-100 px-2 py-0.5 rounded text-gray-600">#{log.entity_id}</span>
                    ) : '—'}
                  </td>
                  <td className="px-5 py-3.5 text-gray-500 text-xs font-mono">
                    {log.ip_address ? (
                      <span className="flex items-center gap-1"><Monitor className="h-3.5 w-3.5 text-gray-400" />{log.ip_address}</span>
                    ) : '—'}
                  </td>
                  <td className="px-5 py-3.5">
                    {(log.old_values || log.new_values) ? (
                      <details className="cursor-pointer">
                        <summary className="text-xs text-blue-600 hover:text-blue-700 font-medium select-none">View diff</summary>
                        <div className="mt-2 space-y-1.5 max-w-xs">
                          {log.old_values && (
                            <div>
                              <span className="text-xs font-semibold text-red-600">Before:</span>
                              <pre className="text-xs bg-red-50 border border-red-100 rounded p-2 mt-0.5 overflow-auto max-h-24 whitespace-pre-wrap break-all">
                                {typeof log.old_values === 'string' ? log.old_values : JSON.stringify(log.old_values, null, 2)}
                              </pre>
                            </div>
                          )}
                          {log.new_values && (
                            <div>
                              <span className="text-xs font-semibold text-green-600">After:</span>
                              <pre className="text-xs bg-green-50 border border-green-100 rounded p-2 mt-0.5 overflow-auto max-h-24 whitespace-pre-wrap break-all">
                                {typeof log.new_values === 'string' ? log.new_values : JSON.stringify(log.new_values, null, 2)}
                              </pre>
                            </div>
                          )}
                        </div>
                      </details>
                    ) : <span className="text-gray-400 text-xs">—</span>}
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan={7} className="px-5 py-12 text-center">
                    <ShieldCheck className="h-10 w-10 text-gray-300 mx-auto mb-2" />
                    <p className="text-gray-500">No audit log entries found.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="px-5 py-4 border-t border-gray-100 flex items-center justify-between">
            <p className="text-sm text-gray-500">Page {page} of {totalPages}</p>
            <div className="flex gap-2">
              {page > 1 && (
                <a href={`/dashboard/audit-logs?page=${page - 1}${sp?.action ? `&action=${sp.action}` : ''}${sp?.entity_type ? `&entity_type=${sp.entity_type}` : ''}`}
                  className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                  Previous
                </a>
              )}
              {page < totalPages && (
                <a href={`/dashboard/audit-logs?page=${page + 1}${sp?.action ? `&action=${sp.action}` : ''}${sp?.entity_type ? `&entity_type=${sp.entity_type}` : ''}`}
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors">
                  Next
                </a>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
