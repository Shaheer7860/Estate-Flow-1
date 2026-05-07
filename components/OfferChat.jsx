'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Send, TrendingUp, MessageCircle, RefreshCw, X } from 'lucide-react';

function fmt(num) {
  return new Intl.NumberFormat('en-PK', { style: 'currency', currency: 'PKR', maximumFractionDigits: 0 }).format(num);
}

function formatTime(dt) {
  if (!dt) return '';
  const d = new Date(dt);
  return d.toLocaleDateString('en-PK', { month: 'short', day: 'numeric' }) +
    ' · ' + d.toLocaleTimeString('en-PK', { hour: '2-digit', minute: '2-digit' });
}

export default function OfferChat({ offerId, currentUserId, currentRole, offerAmount, onCounterSent }) {
  const [messages, setMessages]       = useState([]);
  const [loading, setLoading]         = useState(true);
  const [content, setContent]         = useState('');
  const [isCounter, setIsCounter]     = useState(false);
  const [counterAmount, setCounterAmount] = useState('');
  const [sending, setSending]         = useState(false);
  const [error, setError]             = useState('');
  const bottomRef = useRef(null);

  const fetchMessages = useCallback(async () => {
    try {
      const res  = await fetch(`/api/offers/${offerId}/messages`);
      const data = await res.json();
      setMessages(Array.isArray(data) ? data : []);
    } catch {
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, [offerId]);

  useEffect(() => { fetchMessages(); }, [fetchMessages]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  async function handleSend() {
    const trimmed = content.trim();
    if (!trimmed && !(isCounter && counterAmount)) return;
    if (isCounter && (!counterAmount || parseFloat(counterAmount) <= 0)) {
      setError('Enter a valid counter-offer amount.');
      return;
    }
    setSending(true);
    setError('');
    try {
      const res = await fetch(`/api/offers/${offerId}/messages`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_id:    currentUserId,
          sender_role:  currentRole,
          message_type: isCounter ? 'CounterOffer' : 'Message',
          amount:       isCounter ? counterAmount : null,
          content:      trimmed || `Counter-offer of ${fmt(counterAmount)}`,
        }),
      });
      if (!res.ok) throw new Error((await res.json()).error || 'Failed to send.');
      setContent('');
      setCounterAmount('');
      setIsCounter(false);
      await fetchMessages();
      if (isCounter && onCounterSent) onCounterSent();
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  }

  return (
    <div className="flex flex-col h-full min-h-0">
      {/* Message thread */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0" style={{ maxHeight: '320px' }}>
        {loading ? (
          <div className="flex justify-center py-10">
            <div className="h-5 w-5 border-2 border-blue-500/30 border-t-blue-500 rounded-full animate-spin" />
          </div>
        ) : messages.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <MessageCircle className="h-8 w-8 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">No messages yet.</p>
            <p className="text-xs mt-1">Start the conversation or make a counter-offer.</p>
          </div>
        ) : (
          messages.map(msg => {
            const isMine    = msg.sender_role === currentRole;
            const isCounterMsg = msg.message_type === 'CounterOffer';
            const senderName = msg.users
              ? `${msg.users.first_name} ${msg.users.last_name}`
              : msg.sender_role;

            return (
              <div key={msg.id} className={`flex ${isMine ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[78%] rounded-2xl px-4 py-2.5 shadow-sm ${
                  isMine
                    ? 'bg-blue-600 text-white rounded-br-none'
                    : 'bg-gray-100 text-gray-900 rounded-bl-none'
                }`}>
                  {isCounterMsg && (
                    <div className={`flex items-center gap-1 text-xs font-bold mb-1.5 ${
                      isMine ? 'text-blue-200' : 'text-orange-600'
                    }`}>
                      <TrendingUp className="h-3.5 w-3.5" />
                      Counter Offer
                    </div>
                  )}
                  {isCounterMsg && msg.amount && (
                    <p className={`text-xl font-extrabold mb-1 ${
                      isMine ? 'text-white' : 'text-green-700'
                    }`}>
                      {fmt(msg.amount)}
                    </p>
                  )}
                  <p className="text-sm leading-relaxed">{msg.content}</p>
                  <p className={`text-xs mt-1.5 ${isMine ? 'text-blue-200' : 'text-gray-400'}`}>
                    {senderName} · {formatTime(msg.created_at)}
                  </p>
                </div>
              </div>
            );
          })
        )}
        <div ref={bottomRef} />
      </div>

      {/* Composer */}
      <div className="border-t border-gray-200 p-3 space-y-2 shrink-0">
        {error && <p className="text-xs text-red-600 px-1">{error}</p>}

        {isCounter && (
          <div className="flex items-center gap-2 bg-orange-50 border border-orange-200 rounded-lg px-3 py-2">
            <TrendingUp className="h-4 w-4 text-orange-500 shrink-0" />
            <span className="text-xs font-semibold text-orange-700 whitespace-nowrap">PKR</span>
            <input
              type="number" min="1" value={counterAmount}
              onChange={e => setCounterAmount(e.target.value)}
              placeholder="Counter-offer amount"
              className="flex-1 bg-transparent text-sm font-bold text-orange-700 outline-none placeholder-orange-300 min-w-0"
            />
            <button onClick={() => { setIsCounter(false); setCounterAmount(''); setError(''); }}
              className="text-orange-400 hover:text-orange-600">
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        )}

        <div className="flex gap-2">
          <input
            value={content}
            onChange={e => setContent(e.target.value)}
            onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend(); } }}
            placeholder={isCounter ? 'Add a note (optional)...' : 'Type a message...'}
            className="flex-1 px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none min-w-0"
          />
          {!isCounter && (
            <button
              onClick={() => { setIsCounter(true); setError(''); }}
              title="Make Counter-Offer"
              className="px-3 py-2 border border-orange-300 text-orange-600 hover:bg-orange-50 rounded-lg transition-colors shrink-0"
            >
              <TrendingUp className="h-4 w-4" />
            </button>
          )}
          <button
            onClick={handleSend}
            disabled={sending || (!content.trim() && !(isCounter && counterAmount))}
            className="px-3 py-2 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-lg transition-colors shrink-0"
          >
            {sending
              ? <RefreshCw className="h-4 w-4 animate-spin" />
              : <Send className="h-4 w-4" />}
          </button>
        </div>
        {!isCounter && (
          <p className="text-xs text-gray-400 text-center">
            Press <kbd className="bg-gray-100 px-1 rounded text-gray-500">↵ Enter</kbd> to send · or
            <button onClick={() => setIsCounter(true)} className="text-orange-500 hover:text-orange-600 font-medium ml-1">
              make a counter-offer
            </button>
          </p>
        )}
      </div>
    </div>
  );
}
