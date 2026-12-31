'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  Clock,
  KeyRound,
  Layers,
  LifeBuoy,
  Phone,
  Sparkles,
  Tag,
  Users,
  X
} from 'lucide-react';

type ChatMessage = {
  id: string;
  role: 'bot' | 'user';
  text: string;
  link?: { label: string; href: string } | null;
};

const quickPrompts = [
  { label: 'Services', query: 'What services do you offer?', icon: Layers },
  { label: 'Pricing', query: 'What is your pricing?', icon: Tag },
  { label: 'Timeline', query: 'How long does it take to build?', icon: Clock },
  { label: 'Support', query: 'Do you provide support after launch?', icon: LifeBuoy },
  { label: 'Ownership', query: 'Who owns the source code?', icon: KeyRound },
  { label: 'Clients', query: 'Show me your clients and portfolio', icon: Users },
  { label: 'Contact', query: 'How can I contact you?', icon: Phone },
  { label: 'Demo First', query: 'How does the demo first guarantee work?', icon: Sparkles }
];

function BotAvatar({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      fill="none"
      aria-hidden="true"
    >
      <circle cx="20" cy="20" r="19" fill="#180d30" stroke="#a855f7" strokeWidth="1.5" />
      <rect x="18.5" y="6" width="3" height="5" rx="1.5" fill="#c084fc" />
      <circle cx="20" cy="6" r="2.2" fill="#e9d5ff" />
      <rect x="9" y="11" width="22" height="17" rx="5" fill="#f5f3ff" />
      <rect x="12" y="14" width="16" height="11" rx="3" fill="#0f0722" />
      <rect x="14.5" y="17.5" width="3.5" height="4" rx="1" fill="#38bdf8" />
      <rect x="22" y="17.5" width="3.5" height="4" rx="1" fill="#38bdf8" />
      <rect x="17" y="23" width="6" height="1.6" rx="0.8" fill="#a855f7" />
      <rect x="6" y="17" width="3" height="5" rx="1.5" fill="#a855f7" />
      <rect x="31" y="17" width="3" height="5" rx="1.5" fill="#a855f7" />
      <rect x="14" y="30" width="12" height="4" rx="2" fill="#a855f7" />
    </svg>
  );
}

export default function SpaceTecBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'bot',
      text: 'Hi, I am SpaceTec Bot. Ask me about our services, pricing, timelines, demo-first guarantee or support.'
    }
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing, open]);

  const askBot = async (question: string) => {
    const clean = question.trim();
    if (!clean || typing) return;

    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, role: 'user', text: clean }
    ]);
    setInput('');
    setTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: clean })
      });
      const data = await res.json();
      await new Promise((r) => setTimeout(r, 320));
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          text: data.reply || 'Sorry, I could not answer that right now.',
          link: data.link ?? null
        }
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          role: 'bot',
          text: 'Network issue. You can reach us anytime on WhatsApp or via /contact!',
          link: { label: 'Open Contact Page', href: '/contact' }
        }
      ]);
    } finally {
      setTyping(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    askBot(input);
  };

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.section
            className="bot-window"
            role="dialog"
            aria-label="SpaceTec AI Bot"
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.95 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bot-header">
              <div className="bot-header-left">
                <BotAvatar size={40} />
                <div>
                  <h3>SpaceTec Bot</h3>
                  <span className="bot-status">
                    <i /> Automated AI answers
                  </span>
                </div>
              </div>
              <button
                type="button"
                className="bot-close-btn"
                onClick={() => setOpen(false)}
                aria-label="Close SpaceTec Bot"
              >
                <X size={18} />
              </button>
            </div>

            <div className="bot-body">
              {messages.map((msg) => (
                <div key={msg.id} className={`bot-msg-row ${msg.role}`}>
                  {msg.role === 'bot' && <BotAvatar size={28} />}
                  <div className={`bot-bubble ${msg.role}`}>
                    <p>{msg.text}</p>
                    {msg.link && (
                      <Link
                        href={msg.link.href}
                        className="bot-msg-link"
                        onClick={() => setOpen(false)}
                      >
                        {msg.link.label} →
                      </Link>
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && (
                <div className="bot-quick-grid">
                  {quickPrompts.map((item) => {
                    const Icon = item.icon;
                    return (
                      <button
                        key={item.label}
                        type="button"
                        className="bot-quick-btn"
                        onClick={() => askBot(item.query)}
                      >
                        <Icon size={14} />
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              {typing && (
                <div className="bot-msg-row bot">
                  <BotAvatar size={28} />
                  <div className="bot-bubble bot typing-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
              )}
              <div ref={endRef} />
            </div>

            <form className="bot-input-bar" onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Ask a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
                aria-label="Ask SpaceTec Bot"
              />
              <button
                type="submit"
                className="bot-send-btn"
                disabled={!input.trim() || typing}
                aria-label="Send message"
              >
                <ArrowUp size={16} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <button
        type="button"
        className={`dock-btn bot-fab ${open ? 'open' : ''}`}
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? 'Close AI assistant' : 'Open SpaceTec AI Bot'}
        title="Ask SpaceTec Bot"
      >
        <BotAvatar size={38} />
      </button>
    </>
  );
}
