'use client';

import { useEffect, useState, useRef } from 'react';
import { MessageSquare, GripVertical, User, Building2, Clock, ChevronDown } from 'lucide-react';
import { format } from 'date-fns';

const COLUMNS = [
  { key: 'New',       label: 'New',        color: 'border-blue-400',   bg: 'bg-blue-50',   badge: 'bg-blue-100 text-blue-700' },
  { key: 'Contacted', label: 'Contacted',   color: 'border-yellow-400', bg: 'bg-yellow-50',  badge: 'bg-yellow-100 text-yellow-700' },
  { key: 'Converted', label: 'Converted',   color: 'border-green-400',  bg: 'bg-green-50',   badge: 'bg-green-100 text-green-700' },
  { key: 'Closed',    label: 'Closed',      color: 'border-gray-400',   bg: 'bg-gray-50',    badge: 'bg-gray-200 text-gray-600' },
];

export default function AgentEnquiriesKanban() {
  const [enquiries, setEnquiries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [dragging, setDragging] = useState(null);
  const [dragOver, setDragOver] = useState(null);
  const [expandedCard, setExpandedCard] = useState(null);

  useEffect(() => { fetchEnquiries(); }, []);

  async function fetchEnquiries() {
    setLoading(true);
    try {
      const res = await fetch('/api/enquiries');
      const data = await res.json();
      setEnquiries(data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  }

  async function moveCard(id, newStatus) {
    setEnquiries(prev =>
      prev.map(e => (e.id === id ? { ...e, status: newStatus } : e))
    );
    try {
      await fetch(`/api/enquiries/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
    } catch {
      fetchEnquiries();
    }
  }

  /* ── Drag handlers ── */
  function onDragStart(e, enquiry) {
    setDragging(enquiry.id);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', enquiry.id.toString());
  }
  function onDragEnd() { setDragging(null); setDragOver(null); }
  function onDragOverCol(e, colKey) { e.preventDefault(); setDragOver(colKey); }
  function onDropCol(e, colKey) {
    e.preventDefault();
    const id = parseInt(e.dataTransfer.getData('text/plain'));
    if (!id) return;
    const card = enquiries.find(eq => eq.id === id);
    if (card && card.status !== colKey) moveCard(id, colKey);
    setDragging(null);
    setDragOver(null);
  }

  /* ── Mobile: dropdown status change ── */
  function handleMobileStatusChange(id, newStatus) {
    moveCard(id, newStatus);
  }

  const grouped = {};
  COLUMNS.forEach(c => { grouped[c.key] = []; });
  enquiries.forEach(e => {
    if (grouped[e.status]) grouped[e.status].push(e);
  });

  if (loading) return (
    <div className="flex items-center justify-center py-20">
      <div className="h-8 w-8 border-2 border-green-500/30 border-t-green-500 rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <MessageSquare className="h-6 w-6 text-green-600" />
          Enquiries Board
        </h1>
        <p className="text-gray-500 mt-1">Drag enquiries across stages to track their lifecycle.</p>
      </div>

      {/* Kanban grid — scroll horizontally on mobile */}
      <div className="flex gap-4 overflow-x-auto pb-4 snap-x snap-mandatory">
        {COLUMNS.map(col => (
          <div
            key={col.key}
            className={`flex-shrink-0 w-[300px] snap-start rounded-xl border-t-4 ${col.color} bg-white border border-gray-200 flex flex-col max-h-[calc(100vh-220px)] transition-shadow ${
              dragOver === col.key ? 'ring-2 ring-green-400 shadow-lg' : ''
            }`}
            onDragOver={e => onDragOverCol(e, col.key)}
            onDragLeave={() => setDragOver(null)}
            onDrop={e => onDropCol(e, col.key)}
          >
            {/* Column header */}
            <div className={`px-4 py-3 flex items-center justify-between ${col.bg} rounded-t-lg`}>
              <span className="text-sm font-semibold text-gray-800">{col.label}</span>
              <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${col.badge}`}>
                {grouped[col.key].length}
              </span>
            </div>

            {/* Cards */}
            <div className="flex-1 overflow-y-auto p-3 space-y-2.5 min-h-[120px]">
              {grouped[col.key].length === 0 ? (
                <div className="flex items-center justify-center h-20 text-xs text-gray-400 border-2 border-dashed border-gray-200 rounded-lg">
                  Drop here
                </div>
              ) : grouped[col.key].map(eq => (
                <div
                  key={eq.id}
                  draggable
                  onDragStart={e => onDragStart(e, eq)}
                  onDragEnd={onDragEnd}
                  className={`bg-white border border-gray-200 rounded-lg p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-all group ${
                    dragging === eq.id ? 'opacity-40 scale-95' : ''
                  }`}
                >
                  {/* Grip + property */}
                  <div className="flex items-start gap-2 mb-2">
                    <GripVertical className="h-4 w-4 text-gray-300 mt-0.5 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{eq.properties?.title || `Property #${eq.property_id}`}</p>
                      {eq.users && (
                        <p className="text-xs text-gray-500 flex items-center gap-1 mt-0.5 truncate">
                          <User className="h-3 w-3 shrink-0" />
                          {eq.users.first_name} {eq.users.last_name}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Message preview */}
                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">{eq.message}</p>

                  {/* Footer */}
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-gray-400 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {eq.created_at ? format(new Date(eq.created_at), 'MMM d') : '—'}
                    </span>

                    {/* Mobile: dropdown to move */}
                    <select
                      value={eq.status}
                      onChange={e => handleMobileStatusChange(eq.id, e.target.value)}
                      className="lg:hidden text-[10px] bg-gray-50 border border-gray-200 rounded px-1 py-0.5 text-gray-600"
                    >
                      {COLUMNS.map(c => <option key={c.key} value={c.key}>{c.label}</option>)}
                    </select>

                    <span className="text-[10px] font-mono text-gray-300">#{eq.id}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
