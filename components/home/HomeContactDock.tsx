'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import Link from 'next/link';
import { Headset, PhoneCall, X } from 'lucide-react';
import { BOOKING_CHAT_ENDPOINT, QUICK_CONTACT } from '@/lib/contact/quickContact';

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

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

export default function HomeContactDock() {
  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [draft, setDraft] = useState<Record<string, unknown>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [actions, setActions] = useState<{ checkoutUrl?: string; thankYouUrl?: string }>({});
  const [input, setInput] = useState('');
  const threadRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const scrollThread = useCallback(() => {
    const el = threadRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, []);

  useEffect(() => {
    scrollThread();
  }, [messages, scrollThread]);

  const bootstrapChat = useCallback(() => {
    if (!messages.length) {
      setMessages([INTRO]);
      setSuggestions([...INTRO_SUGGESTIONS]);
    }
  }, [messages.length]);

  const openChat = useCallback(
    (focusInput?: boolean) => {
      setOpen(true);
      bootstrapChat();
      if (focusInput) {
        requestAnimationFrame(() => inputRef.current?.focus());
      }
    },
    [bootstrapChat],
  );

  const closeChat = () => {
    setOpen(false);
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

  const dock = (
    <div
      className={`hp-contact-dock${open ? ' hp-contact-dock--open' : ''}`}
      aria-label="Quick contact and assistant"
    >
      {open ? (
        <section className="hp-chat-panel" aria-label="Bansal Immigration assistant">
          <header className="hp-chat-head">
            <div>
              <p className="hp-chat-eyebrow">Bansal Immigration</p>
              <h2>Assistant</h2>
            </div>
            <button type="button" className="hp-chat-close" onClick={closeChat} aria-label="Close chat">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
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
                  onClick={() => {
                    if (label === 'Try again') {
                      const lastUser = [...messages].reverse().find((m) => m.role === 'user');
                      if (lastUser) void send(lastUser.content);
                      return;
                    }
                    void send(label);
                  }}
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
      ) : null}

      {!open ? (
        <div className="hp-fab-stack">
          <button
            type="button"
            className="hp-fab hp-fab--ai"
            aria-label="Open AI assistant"
            aria-expanded={false}
            onClick={() => openChat(true)}
          >
            <Headset className="h-[22px] w-[22px]" strokeWidth={2.2} aria-hidden="true" />
          </button>
          <a
            href={QUICK_CONTACT.phoneHref}
            className="hp-fab hp-fab--call"
            aria-label={`Call ${QUICK_CONTACT.phoneLabel}`}
            data-analytics-event="phone_click"
            data-analytics-location="home_contact_rail"
          >
            <PhoneCall className="h-[22px] w-[22px]" strokeWidth={2.2} aria-hidden="true" />
          </a>
          <a
            href={QUICK_CONTACT.whatsappHref}
            className="hp-fab hp-fab--wa"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Message us on WhatsApp"
            data-analytics-event="whatsapp_click"
            data-analytics-location="home_contact_rail"
          >
            <WhatsAppIcon />
          </a>
        </div>
      ) : null}
    </div>
  );

  if (!mounted) return null;
  return createPortal(dock, document.body);
}