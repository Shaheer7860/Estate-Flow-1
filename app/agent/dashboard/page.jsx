'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { MessageSquare, Zap, CheckCircle, XCircle } from 'lucide-react';

export default function AgentDashboardPage() {
  const [counts, setCounts] = useState({ New: 0, Contacted: 0, Converted: 0, Closed: 0 });

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch('/api/enquiries');
        const data = await res.json();
        const c = { New: 0, Contacted: 0, Converted: 0, Closed: 0 };
        data.forEach(e => { if (c[e.status] !== undefined) c[e.status]++; });
        setCounts(c);
      } catch {}
    })();
  }, []);

  const cards = [
    { label: 'New',       count: counts.New,       icon: MessageSquare, color: 'blue' },
    { label: 'Contacted', count: counts.Contacted,  icon: Zap,          color: 'yellow' },
    { label: 'Converted', count: counts.Converted,  icon: CheckCircle,  color: 'green' },
    { label: 'Closed',    count: counts.Closed,     icon: XCircle,      color: 'gray' },
  ];

  const bg = { blue: 'bg-blue-50', yellow: 'bg-yellow-50', green: 'bg-green-50', gray: 'bg-gray-100' };
  const ic = { blue: 'text-blue-600', yellow: 'text-yellow-600', green: 'text-green-600', gray: 'text-gray-500' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Agent Dashboard</h1>
        <p className="text-gray-500 mt-1">Overview of your enquiry pipeline.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(c => (
          <div key={c.label} className="bg-white rounded-xl border border-gray-200 p-5">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium text-gray-500">{c.label}</span>
              <div className={`p-2 rounded-lg ${bg[c.color]}`}>
                <c.icon className={`h-4 w-4 ${ic[c.color]}`} />
              </div>
            </div>
            <p className="text-3xl font-bold text-gray-900">{c.count}</p>
          </div>
        ))}
      </div>

      <Link href="/agent/enquiries"
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm font-medium transition-colors">
        <MessageSquare className="h-4 w-4" />
        Open Enquiries Board
      </Link>
    </div>
  );
}
