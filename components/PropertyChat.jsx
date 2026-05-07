'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { MessageCircle, Send, RefreshCw, User, ExternalLink, CheckCircle2, LogIn } from 'lucide-react';
import { getSession, setSession, clearSession } from '@/lib/session';

const DASHBOARD_LABELS = {
  Tenant: { label: 'Tenant Dashboard', href: '/tenant' },
  Owner:  { label: 'Owner Dashboard',  href: '/owner/dashboard' },
};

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

export default function PropertyChat({ propertyId, ownerName }) {
  const router = useRouter();
  const [session,     setSessionState] = useState(null);
  const [messages,    setMessages]     = useState([]);
  const [loadingMsgs, setLoadingMsgs] = useState(false);
  const [content,     setContent]     = useState('');
  const [sending,     setSending]     = useState(false);
  const [error,       setError]       = useState('');
  const [dashboard,   setDashboard]   = useState(null);
  const [toast,       setToast]       = useState(false);
  const bottomRef = useRef(null);
  const pollRef   = useRef(null);

  useEffect(() => {
    const s = getSession();
    if (s?.id) {
      setSessionState(s);
      if (DASHBOARD_LABELS[s.role]) setDashboard(DASHBOARD_LABELS[s.role]);
    }
  }, []);

  const checkRole = useCallback(async (userId, currentRole) => {
    try {
      const res  = await fetch(`/api/user/profile?id=${userId}`);
      const data = await res.json();
      if (data.role && data.role !== currentRole && DASHBOARD_LABELS[data.role]) {
        const updated = { ...getSession(), role: data.role };
        setSession(updated);
        setSessionState(updated);
        setDashboard(DASHBOARD_LABELS[data.role]);
      }
    } catch { /* silent */ }
  }, []);

  const fetchMessages = useCallback(async (userId) => {
    if (!userId) return;
    setLoadingMsgs(true);
    try {
      const res  = await fetch(`/api/properties/${propertyId}/chat?sender_id=${userId}`);
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch {
      setMessages([]);
    } finally {
      setLoadingMsgs(false);
    }
  }, [propertyId]);

  useEffect(() => {
    if (!session?.id) return;
    fetchMessages(session.id);

    if (!DASHBOARD_LABELS[session.role]) {
      pollRef.current = setInterval(() => {
        checkRole(session.id, session.role);
        fetchMessages(session.id);
      }, 15000);
    }
    return () => clearInterval(pollRef.current);
  }, [session, fetchMessages, checkRole]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  function handleSignInClick() {
    setToast(true);
    setTimeout(() => router.push(`/signin?redirect=/properties/${propertyId}`), 2500);
  }

  async function handleSend() {
    const trimmed = content.trim();
    if (!trimmed || !session?.id) return;
    setSending(true);
    setError('');
    try {
      const res = await fetch(`/api/properties/${propertyId}/chat`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_id:   session.id,
          sender_name: `${session.first_name} ${session.last_name}`.trim(),
          is_owner:    false,
          content:     trimmed,
        }),
      });
      if (!res.ok) throw new Error((await res.json()).error || 'Send failed.');
      setContent('');
      await fetchMessages(session.id);
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-3 px-5 py-3.5 bg-gradient-to-r from-blue-600 to-blue-700">
        <div className="h-8 w-8 bg-white/20 rounded-full flex items-center justify-center shrink-0">
          <MessageCircle className="h-4 w-4 text-white" />
        </div>
        <div>
          <p className="text-sm font-semibold text-white">Chat with Owner</p>
          {ownerName && <p className="text-xs text-blue-200">{ownerName}</p>}
        </div>
      </div>

      {!session ? (
        <div className="p-5 text-center">
          {toast && (
            <div className="mb-4 px-4 py-2.5 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-700 flex items-center gap-2 justify-center">
              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
              Please sign in to chat in real time…
            </div>
          )}
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <MessageCircle className="h-6 w-6 text-gray-400" />
          </div>
          <p className="text-sm font-semibold text-gray-800 mb-1">Chat with the owner</p>
          <p className="text-xs text-gray-400 mb-4">Sign in to send messages and get real-time replies</p>
          <button onClick={handleSignInClick}
            className="w-full py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-colors flex items-center justify-center gap-2">
            <LogIn className="h-4 w-4" /> Sign In to Chat
          </button>
        </div>
      ) : (
        <div className="flex flex-col">
          {/* User banner */}
          <div className="flex items-center gap-2 px-4 py-2 bg-gray-50 border-b border-gray-100">
            <User className="h-3.5 w-3.5 text-gray-400" />
            <span className="text-xs text-gray-600 font-medium">{session.first_name} {session.last_name}</span>
            <button onClick={() => { clearSession(); setSessionState(null); setMessages([]); setDashboard(null); clearInterval(pollRef.current); }}
              className="ml-auto text-xs text-gray-400 hover:text-red-500 transition-colors">
              Not you?
            </button>
          </div>

          {/* Dashboard ready banner */}
          {dashboard && (
            <a href={dashboard.href}
              className="flex items-center gap-3 px-4 py-3 bg-green-50 border-b border-green-200 hover:bg-green-100 transition-colors group">
              <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold text-green-800">Your account is ready!</p>
                <p className="text-xs text-green-600">Access your {dashboard.label}</p>
              </div>
              <ExternalLink className="h-4 w-4 text-green-500 group-hover:text-green-700 shrink-0" />
            </a>
          )}

          {/* Messages */}
          <div className="overflow-y-auto p-4 space-y-3" style={{ maxHeight: '260px', minHeight: '100px' }}>
            {loadingMsgs ? (
              <div className="flex justify-center py-6">
                <div className="h-5 w-5 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
              </div>
            ) : messages.length === 0 ? (
              <div className="text-center py-6">
                <MessageCircle className="h-7 w-7 text-gray-200 mx-auto mb-2" />
                <p className="text-xs text-gray-400">Say hello to start the conversation!</p>
              </div>
            ) : (
              messages.map(msg => {
                const mine = !msg.is_owner;
                const name = msg.is_owner
                  ? (ownerName || 'Owner')
                  : (msg.sender_name || `${msg.users?.first_name ?? ''} ${msg.users?.last_name ?? ''}`.trim());
                return (
                  <div key={msg.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 ${
                      mine ? 'bg-blue-600 text-white rounded-br-none' : 'bg-gray-100 text-gray-900 rounded-bl-none'
                    }`}>
                      <p className="text-sm leading-relaxed">{msg.content}</p>
                      <p className={`text-xs mt-1 ${mine ? 'text-blue-200' : 'text-gray-400'}`}>
                        {name} · {formatTime(msg.created_at)}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={bottomRef} />
          </div>

          {/* Composer */}
          <div className="border-t border-gray-100 p-3">
            {error && <p className="text-xs text-red-600 mb-2">{error}</p>}
            <div className="flex gap-2">
              <input
                value={content}
                onChange={e => setContent(e.target.value)}
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
                placeholder="Type a message..."
                className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              />
              <button onClick={handleSend} disabled={sending || !content.trim()}
                className="px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg transition-colors shrink-0">
                {sending ? <RefreshCw className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
