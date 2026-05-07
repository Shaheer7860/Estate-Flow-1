'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { MessageCircle, Building2, Send, RefreshCw, User } from 'lucide-react';
import { getSession } from '@/lib/session';

function formatTime(dt) {
  if (!dt) return '';
  const d = new Date(dt);
  const now = new Date();
  const diffMin = Math.floor((now - d) / 60000);
  if (diffMin < 1)    return 'just now';
  if (diffMin < 60)   return `${diffMin}m ago`;
  if (diffMin < 1440) return `${Math.floor(diffMin / 60)}h ago`;
  return d.toLocaleDateString('en-PK', { month: 'short', day: 'numeric' });
}

export default function OwnerMessagesPage() {
  const [owner, setOwner]           = useState(null);
  const [threads, setThreads]       = useState([]);
  const [loading, setLoading]       = useState(true);
  const [selected, setSelected]     = useState(null);
  const [messages, setMessages]     = useState([]);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [reply, setReply]           = useState('');
  const [sending, setSending]       = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    const s = getSession();
    if (s?.id) setOwner(s);
  }, []);

  const fetchThreads = useCallback(async () => {
    if (!owner?.id) return;
    setLoading(true);
    try {
      const res  = await fetch(`/api/owner/messages?owner_id=${owner.id}`);
      const data = await res.json();
      setThreads(Array.isArray(data) ? data : []);
    } catch {
      setThreads([]);
    } finally {
      setLoading(false);
    }
  }, [owner]);

  useEffect(() => { fetchThreads(); }, [fetchThreads]);

  const fetchMessages = useCallback(async (propertyId, senderId) => {
    setLoadingMsgs(true);
    try {
      const url = senderId
        ? `/api/properties/${propertyId}/chat?sender_id=${senderId}`
        : `/api/properties/${propertyId}/chat`;
      const res  = await fetch(url);
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch {
      setMessages([]);
    } finally {
      setLoadingMsgs(false);
    }
  }, []);

  useEffect(() => {
    if (selected) fetchMessages(selected.property_id, selected.sender_id);
  }, [selected, fetchMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleReply() {
    const trimmed = reply.trim();
    if (!trimmed || !selected || !owner?.id) return;
    setSending(true);
    try {
      const res = await fetch(`/api/properties/${selected.property_id}/chat`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_id:   owner.id,
          sender_name: `${owner.first_name} ${owner.last_name}`.trim(),
          is_owner:    true,
          content:     trimmed,
        }),
      });
      if (res.ok) {
        setReply('');
        await fetchMessages(selected.property_id, selected.sender_id);
      }
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="space-y-4 max-w-6xl">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-orange-100 rounded-xl">
          <MessageCircle className="h-5 w-5 text-orange-600" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
          <p className="text-gray-500 text-sm mt-0.5">Inquiries from prospective buyers on your properties.</p>
        </div>
      </div>

      <div className="flex gap-4 h-[calc(100vh-220px)] min-h-[400px]">
        {/* Thread list */}
        <div className="w-80 shrink-0 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          <div className="px-4 py-3 border-b border-gray-100 bg-gray-50">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Conversations</p>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-gray-100">
            {loading ? (
              <div className="flex justify-center py-10">
                <div className="h-5 w-5 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
              </div>
            ) : threads.length === 0 ? (
              <div className="text-center py-12 px-4">
                <MessageCircle className="h-8 w-8 text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-gray-400">No messages yet.</p>
                <p className="text-xs text-gray-300 mt-1">Inquiries will appear here when someone chats on your listings.</p>
              </div>
            ) : (
              threads.map(t => (
                <button
                  key={`${t.property_id}-${t.sender_id}`}
                  onClick={() => setSelected(t)}
                  className={`w-full text-left px-4 py-3.5 hover:bg-orange-50 transition-colors ${
                    selected?.property_id === t.property_id && selected?.sender_id === t.sender_id
                      ? 'bg-orange-50 border-l-2 border-orange-500'
                      : ''
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="h-9 w-9 bg-blue-100 rounded-full flex items-center justify-center shrink-0">
                      <User className="h-4 w-4 text-blue-600" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="font-semibold text-gray-900 text-sm truncate">{t.sender_name || 'Visitor'}</p>
                      <p className="text-xs text-orange-600 truncate">{t.property_title}</p>
                      <p className="text-xs text-gray-400 truncate mt-0.5">{t.last_message}</p>
                    </div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>

        {/* Chat panel */}
        <div className="flex-1 bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden flex flex-col">
          {!selected ? (
            <div className="flex-1 flex flex-col items-center justify-center text-gray-300 gap-3">
              <MessageCircle className="h-12 w-12" />
              <p className="text-sm">Select a conversation to view messages</p>
            </div>
          ) : (
            <>
              <div className="px-5 py-4 border-b border-gray-100 bg-gray-50 flex items-center gap-3">
                <div className="h-9 w-9 bg-orange-100 rounded-full flex items-center justify-center">
                  <Building2 className="h-4 w-4 text-orange-600" />
                </div>
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{selected.property_title}</p>
                  <p className="text-xs text-gray-400">Chatting with {selected.sender_name || 'Visitor'}</p>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {loadingMsgs ? (
                  <div className="flex justify-center py-10">
                    <div className="h-5 w-5 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
                  </div>
                ) : (
                  messages.map(msg => {
                    const mine = msg.is_owner;
                    return (
                      <div key={msg.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[75%] rounded-2xl px-4 py-2.5 ${
                          mine
                            ? 'bg-orange-500 text-white rounded-br-none'
                            : 'bg-gray-100 text-gray-900 rounded-bl-none'
                        }`}>
                          <p className="text-sm leading-relaxed">{msg.content}</p>
                          <p className={`text-xs mt-1 ${mine ? 'text-orange-200' : 'text-gray-400'}`}>
                            {mine ? 'You' : (msg.sender_name || 'Visitor')} · {formatTime(msg.created_at)}
                          </p>
                        </div>
                      </div>
                    );
                  })
                )}
                <div ref={bottomRef} />
              </div>

              <div className="border-t border-gray-100 p-3">
                <div className="flex gap-2">
                  <input
                    value={reply}
                    onChange={e => setReply(e.target.value)}
                    onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleReply(); } }}
                    placeholder="Reply to this inquiry..."
                    className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-400 outline-none"
                  />
                  <button
                    onClick={handleReply}
                    disabled={sending || !reply.trim()}
                    className="px-3 py-2 bg-orange-500 hover:bg-orange-600 disabled:opacity-50 text-white rounded-lg transition-colors"
                  >
                    {sending ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
