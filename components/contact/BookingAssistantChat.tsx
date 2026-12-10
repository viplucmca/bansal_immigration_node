'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { X } from 'lucide-react';
import {
  BOOKING_CHAT_ENDPOINT,
  CHAT_SUGGESTION_HREFS,
} from '@/lib/contact/quickContact';

type ChatMessage = { role: 'user' | 'assistant'; content: string };

const INTRO: ChatMessage = {
  role: 'assistant',
  content:
    "Hello, I'm the Bansal Immigration assistant. Ask me about consultations, our offices, or visa services. When you're ready, I can book an appointment for you.",
};

const INTRO_SUGGESTIONS = [
  'Consultation fees',
  'Our services',
  'Offices and hours',
  'Book an appointment',
] as const;

type Props = {
  layout?: 'page' | 'panel';
  onClose?: () => void;
  autoFocus?: boolean;
};

export default function BookingAssistantChat({
  layout = 'page',
  onClose,
  autoFocus = true,
}: Props) {
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessage[]>([INTRO]);
  const [suggestions, setSuggestions] = useState<string[]>([...INTRO_SUGGESTIONS]);
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actions, setActions] = useState<{ checkoutUrl?: string; thankYouUrl?: string }>({});
  const [input, setInput] = useState('');
  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollThread = useCallback(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    scrollThread();
  }, [messages, scrollThread]);

  useEffect(() => {
    if (autoFocus) {
      requestAnimationFrame(() => inputRef.current?.focus());
    }
  }, [autoFocus]);

  const onSuggestion = (label: string) => {
    const href = CHAT_SUGGESTION_HREFS[label];
    if (href) {
      router.push(href);
      return;
    }
    if (label === 'Try again') {
      const lastUser = [...messages].reverse().find((m) => m.role === 'user');
      if (lastUser) void send(lastUser.content);
      return;
    }
    void send(label);
  };

  const send = async (text: string) => {
    const value = text.trim();
    if (!value || busy) return;
    setError(null);
    setInput('');
    setSuggestions([]);
    setActions({});
    const nextMessages = [...messages, { role: 'user' as const, content: value }];
    setMessages(nextMessages);
    setBusy(true);

    try {
      const res = await fetch(BOOKING_CHAT_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          text: value,
          draft,
          messages: nextMessages.slice(0, -1),
        }),
      });
      const data = await res.json();
      if (!res.ok || !data?.reply) {
        throw new Error(data?.reply || 'Please try again.');
      }
      setDraft(data.draft || {});
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
      setSuggestions(data.suggestions || []);
      if (data.checkoutUrl || data.thankYouUrl) {
        setActions({ checkoutUrl: data.checkoutUrl, thankYouUrl: data.thankYouUrl });
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Please try again.');
      setSuggestions(['Try again']);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void send(input);
  };

  const panelClass =
    layout === 'page'
      ? 'hp-chat-panel hp-chat-panel--page'
      : 'hp-chat-panel';

  return (
    <section className={panelClass} aria-label="Bansal Immigration assistant">
      <header className="hp-chat-head">
        <div>
          <p className="hp-chat-eyebrow">Bansal Immigration</p>
          <h2>Assistant</h2>
        </div>
        {layout === 'panel' && onClose ? (
          <button type="button" className="hp-chat-close" onClick={onClose} aria-label="Close chat">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        ) : null}
      </header>
      <div className="hp-chat-thread" ref={threadRef}>
        {messages.map((m, i) => (
          <p key={`${m.role}-${i}`} className={`hp-chat-msg hp-chat-msg--${m.role}`}>
            {m.content}
          </p>
        ))}
      </div>
      {suggestions.length > 0 && (
        <div className="hp-chat-suggestions">
          {suggestions.map((label) => (
            <button
              key={label}
              type="button"
              disabled={busy}
              onClick={() => onSuggestion(label)}
            >
              {label}
            </button>
          ))}
        </div>
      )}
      {actions.checkoutUrl && (
        <Link href={actions.checkoutUrl} className="hp-chat-action">
          Open booking page
        </Link>
      )}
      {actions.thankYouUrl && (
        <Link href={actions.thankYouUrl} className="hp-chat-action">
          View confirmation
        </Link>
      )}
      <div className="hp-chat-foot">
        <form className="hp-chat-form" onSubmit={onSubmit}>
          <textarea
            ref={inputRef}
            rows={2}
            maxLength={1000}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a message"
            aria-label="Message"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                void send(input);
              }
            }}
          />
          <button type="submit" disabled={busy}>
            Send
          </button>
        </form>
        {error ? <p className="hp-chat-error">{error}</p> : null}
        <p className="hp-chat-note">
          This chat does not give migration advice. Please do not send passport or identity documents.
        </p>
      </div>
    </section>
  );
}