'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import styles from './WhatsAppWidget.module.css';

const NUMBERS = ['918958006294', '918192911360'] as const;
const PORTAL_ORIGIN = 'https://lms.dbert.in';

interface CandidateContext {
  matched?: boolean;
  email?: string;
  firstName?: string;
  domain?: string;
  offerId?: string;
  offerSigned?: boolean;
  stageLabel?: string;
  latestUtrStatus?: string;
  suggestions?: string[];
  quickAction?: { label: string; url: string };
}

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
  streaming?: boolean;
}

function getInitialEmail(): string {
  if (typeof window === 'undefined') return '';
  try {
    const qs = new URLSearchParams(window.location.search);
    const fromQs = (qs.get('email') || '').trim().toLowerCase();
    if (fromQs && fromQs.includes('@')) {
      localStorage.setItem('dbert_ask_email', fromQs);
      return fromQs;
    }
    return (localStorage.getItem('dbert_ask_email') || '').trim().toLowerCase();
  } catch {
    return '';
  }
}

function sendPortalActivity(eventType: string, email: string, pathname: string, metadata?: Record<string, unknown>) {
  try {
    const payload = JSON.stringify({
      email,
      event_type: eventType,
      pathname: pathname || '/',
      source: 'dbert_website',
      metadata: metadata || {},
    });
    fetch(`${PORTAL_ORIGIN}/api/activity/track`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: payload,
      keepalive: true,
    }).catch(() => {});
  } catch {
    // ignore activity beacon failures
  }
}

function renderFormattedText(text: string) {
  const parts = text.split(/(https?:\/\/[^\s)]+|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (/^https?:\/\//.test(part)) {
      const clean = part.replace(/[.,;!?]+$/, '');
      return (
        <a key={idx} href={clean} target="_blank" rel="noopener noreferrer" style={{ color: '#2563eb', textDecoration: 'underline' }}>
          {clean}
        </a>
      );
    }
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    return <span key={idx}>{part}</span>;
  });
}

export default function WhatsAppWidget() {
  const pathname = usePathname() || '/';
  const wrapperRef = useRef<HTMLDivElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const [isOpen, setIsOpen] = useState(false);
  const [boundEmail, setBoundEmail] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [ctx, setCtx] = useState<CandidateContext>({
    suggestions: [
      'Compare ₹0 external vs ₹499 LMS vs ₹1,999 Fellowship',
      'How does 100% refundable ₹499 cash refund work?',
      'UPI bank limit blocked payment — what should I do?',
      'Verify DBERT MSME UDYAM-UP-29-0109046 credentials',
    ],
  });
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [question, setQuestion] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [cta, setCta] = useState<{ label: string; url: string } | null>(null);
  const initializedRef = useRef(false);

  useEffect(() => {
    let active = true;
    queueMicrotask(() => {
      if (!active) return;
      const initial = getInitialEmail();
      if (initial) {
        setBoundEmail(initial);
        setEmailInput(initial);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;

    const map: Record<string, string> = {
      '/enroll/1999': 'enroll_viewed',
      '/refund': 'refund_viewed',
      '/faq': 'faq_viewed',
      '/ojt': 'ojt_viewed',
      '/labs': 'labs_viewed',
    };
    const matchedKey = Object.keys(map).find((k) => pathname.startsWith(k));
    if (matchedKey) {
      const em = getInitialEmail();
      if (em) sendPortalActivity(map[matchedKey], em, pathname);
    }
  }, [pathname]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (isOpen && wrapperRef.current && !wrapperRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (isOpen && e.key === 'Escape') setIsOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const streamAsk = async (msgText: string, emailToUse: string, initOnly = false) => {
    setIsStreaming(true);
    if (!initOnly && msgText) {
      setMessages((prev) => [...prev, { role: 'user', text: msgText }, { role: 'assistant', text: '', streaming: true }]);
    } else {
      setMessages([{ role: 'assistant', text: '', streaming: true }]);
    }

    try {
      const res = await fetch('/api/ask-dbert', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: msgText,
          email: emailToUse,
          pathname,
          initContext: initOnly,
        }),
      });
      if (!res.body) throw new Error('No response stream');

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      let currentEvent = 'token';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() || '';

        for (const rawLine of lines) {
          const line = rawLine.trim();
          if (!line) continue;
          if (line.startsWith('event:')) {
            currentEvent = line.slice(6).trim();
          } else if (line.startsWith('data:')) {
            const payloadStr = line.slice(5).trim();
            try {
              const payload = JSON.parse(payloadStr);
              if (currentEvent === 'context') {
                setCtx(payload);
              } else if (currentEvent === 'token' && payload.token) {
                setMessages((prev) => {
                  const copy = [...prev];
                  const last = copy[copy.length - 1];
                  if (last && last.role === 'assistant') {
                    copy[copy.length - 1] = { ...last, text: last.text + payload.token, streaming: true };
                  }
                  return copy;
                });
              } else if (currentEvent === 'done') {
                if (payload.ctaUrl && payload.ctaLabel) {
                  setCta({ label: payload.ctaLabel, url: payload.ctaUrl });
                }
              }
            } catch {
              // ignore malformed SSE chunk
            }
          }
        }
      }
    } catch {
      setMessages((prev) => {
        const copy = [...prev];
        const last = copy[copy.length - 1];
        if (last && last.role === 'assistant' && !last.text) {
          copy[copy.length - 1] = {
            role: 'assistant',
            text: 'Check https://dbert.in/faq or message WhatsApp +91 81929 11360 for instant assistance.',
            streaming: false,
          };
        }
        return copy;
      });
    } finally {
      setMessages((prev) => prev.map((m) => ({ ...m, streaming: false })));
      setIsStreaming(false);
    }
  };

  const toggleOpen = (next?: boolean) => {
    const val = next !== undefined ? next : !isOpen;
    setIsOpen(val);
    if (val && !initializedRef.current) {
      initializedRef.current = true;
      streamAsk('', boundEmail, true);
    }
  };

  const handleBindEmail = () => {
    const cleaned = emailInput.trim().toLowerCase();
    setBoundEmail(cleaned);
    try {
      if (cleaned) localStorage.setItem('dbert_ask_email', cleaned);
      else localStorage.removeItem('dbert_ask_email');
    } catch {
      // ignore storage errors
    }
    streamAsk('', cleaned, true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if (!q || isStreaming) return;
    setQuestion('');
    streamAsk(q, boundEmail, false);
  };

  const handleWhatsApp = () => {
    const activeNum = Math.random() < 0.5 ? NUMBERS[0] : NUMBERS[1];
    const lastUser = [...messages].reverse().find((m) => m.role === 'user')?.text || 'Program / Offer inquiry';
    const rawTitle = typeof document !== 'undefined' ? document.title || 'DBERT' : 'DBERT';
    const cleanTitle = rawTitle.replace(/— DBERT.*/, '').replace(/\| DBERT.*/, '').trim() || 'DBERT';
    const payload =
      `Hi DBERT Team, inquiry from dbert.in:\n• Page: ${cleanTitle}\n` +
      (boundEmail ? `• Email: ${boundEmail}\n` : '') +
      (ctx.offerId ? `• Offer: ${ctx.offerId}\n` : '') +
      `• Question: ${lastUser}`;
    window.open(`https://wa.me/${activeNum}?text=${encodeURIComponent(payload)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div ref={wrapperRef} className={styles.wrapper}>
      {isOpen && (
        <div className={styles.card} role="dialog" aria-modal="true" aria-label="Ask DBERT Personalized Assistant">
          <div className={styles.header}>
            <div className={styles.headerInfo} style={{ width: '100%', paddingRight: 18 }}>
              <div className={styles.avatar} style={{ background: '#2563eb' }}>
                <span style={{ fontWeight: 800, color: '#fff', fontSize: 13 }}>AI</span>
                <span className={styles.online} title="Online" />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <h4 className={styles.title}>Ask DBERT Assistant</h4>
                <p className={styles.sub}>
                  {ctx.matched ? `${ctx.firstName} · ${ctx.domain}` : 'Live SSE Policy & Offer Status'}
                </p>
                {ctx.matched && (
                  <div className={styles.stageMeta}>
                    <strong>{ctx.stageLabel}</strong>
                    {ctx.offerId ? ` · ${ctx.offerId} (${ctx.offerSigned ? 'Signed' : 'Unsigned'})` : ''}
                  </div>
                )}
                <div className={styles.emailBar}>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="Bind email for offer/stage context"
                    className={styles.emailInput}
                    aria-label="Bind candidate email"
                  />
                  <button type="button" onClick={handleBindEmail} className={styles.emailBindBtn}>
                    {boundEmail ? 'Sync' : 'Bind'}
                  </button>
                </div>
              </div>
            </div>
            <button type="button" className={styles.close} onClick={() => toggleOpen(false)} aria-label="Close Ask DBERT">
              &times;
            </button>
          </div>

          <div className={styles.body}>
            <div className={styles.messages}>
              {messages.map((m, idx) => (
                <div key={idx} className={m.role === 'user' ? styles.msgUser : styles.msgBot}>
                  {renderFormattedText(m.text)}
                  {m.streaming && <span className={styles.cursor} aria-hidden="true" />}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {cta && (
              <a href={cta.url} target="_blank" rel="noopener noreferrer" className={styles.ctaBanner}>
                {cta.label}
              </a>
            )}

            <div className={styles.chips}>
              {(ctx.suggestions || []).slice(0, 4).map((chipText) => (
                <button
                  key={chipText}
                  type="button"
                  disabled={isStreaming}
                  onClick={() => streamAsk(chipText, boundEmail, false)}
                  className={styles.chip}
                >
                  <span>{chipText}</span>
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className={styles.askForm}>
              <input
                type="text"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                placeholder="Ask about ₹499 vs ₹1,999, UPI, OJT..."
                className={styles.askInput}
                disabled={isStreaming}
              />
              <button type="submit" className={styles.askSubmit} disabled={isStreaming}>
                {isStreaming ? '...' : 'Ask'}
              </button>
            </form>

            <button type="button" className={styles.send} onClick={handleWhatsApp}>
              <span>WhatsApp Admissions (+91 81929 11360) &rarr;</span>
            </button>
            <div className={styles.note}>MSME UDYAM-UP-29-0109046 · Zero Tracking Disclosure</div>
          </div>
        </div>
      )}

      <button
        type="button"
        className={`${styles.bubble} ${isOpen ? styles.bubbleActive : ''}`}
        onClick={() => toggleOpen()}
        aria-label="Open Ask DBERT Assistant"
        aria-expanded={isOpen}
      >
        <div className={styles.pulse} />
        <svg width="26" height="26" viewBox="0 0 24 24" fill="#ffffff" aria-hidden="true" className={styles.icon}>
          <path d="M12 2C6.477 2 2 6.145 2 11.258c0 2.912 1.454 5.51 3.727 7.213V22l3.404-1.869c.908.252 1.872.386 2.869.386 5.523 0 10-4.145 10-9.259C22 6.145 17.523 2 12 2zm1.073 12.444-2.548-2.719-4.97 2.719 5.467-5.803 2.61 2.719 4.908-2.719-5.467 5.803z" />
        </svg>
        <span className={styles.tooltip}>Ask DBERT</span>
      </button>
    </div>
  );
}
