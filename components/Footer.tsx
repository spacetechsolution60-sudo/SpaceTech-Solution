'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';
import { services, site } from '@/lib/site';
import SpaceTecWordmark from './SpaceTecWordmark';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleSubscribe = async (e: FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');
    setFeedback('');

    try {
      const res = await fetch('/api/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus('error');
        setFeedback(data.error || 'Please enter a valid email address.');
        return;
      }
      setStatus('success');
      setFeedback(data.message || 'Subscribed! We will reach out shortly.');
      setEmail('');
    } catch {
      setStatus('error');
      setFeedback('Could not send right now. Please try WhatsApp or email.');
    }
  };

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-top-grid">
          <div className="footer-col">
            <Link href="/" aria-label={site.name} className="footer-logo-clean">
              <img
                src="/spacetec-orbit-transparent.png"
                alt="Space_Tec Solutions"
                className="footer-orbit-logo"
              />
            </Link>
            <p style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--muted)', maxWidth: 270, margin: '0 0 18px' }}>
              Building websites, mobile apps, CRM platforms and SEO growth engines for ambitious businesses.
            </p>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '7px 12px', borderRadius: 999, border: '1px solid var(--line)', fontSize: 11, color: 'var(--text-soft)' }}>
              <span className="live-pulse" />
              {site.availability}
            </div>
          </div>

          <div className="footer-col">
            <h4>Pages</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/services">Services</Link></li>
              <li><Link href="/portfolio">Portfolio</Link></li>
              <li><Link href="/pricing">Pricing</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/faq">FAQ</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`}>{s.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-col">
            <h4>Contact Us</h4>
            <ul>
              <li>
                <a href={`mailto:${site.email}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                  <Mail size={14} style={{ color: 'var(--purple-light)' }} />
                  {site.email}
                </a>
              </li>
              {site.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone.replace(/\D/g, '')}`} style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
                    <Phone size={14} style={{ color: 'var(--purple-light)' }} />
                    {phone}
                  </a>
                </li>
              ))}
              <li style={{ display: 'inline-flex', alignItems: 'center', gap: 8, fontSize: 12.5, color: 'var(--muted)' }}>
                <MapPin size={14} style={{ color: 'var(--purple-light)' }} />
                {site.location}
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-subscribe-bar">
          <div>
            <span className="eyebrow">Stay in touch</span>
            <h3>Leave your email and we will get in touch</h3>
          </div>
          <div>
            <form className="subscribe-form" onSubmit={handleSubscribe}>
              <input
                type="email"
                placeholder="you@company.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                aria-label="Email address"
              />
              <button type="submit" className="btn btn-purple btn-sm" disabled={status === 'loading'}>
                {status === 'loading' ? 'Sending...' : 'Send'} <ArrowRight size={14} />
              </button>
            </form>
            {status === 'success' && (
              <p style={{ margin: '8px 0 0', fontSize: 12, color: '#34d399', display: 'flex', alignItems: 'center', gap: 6 }}>
                <CheckCircle2 size={14} /> {feedback}
              </p>
            )}
            {status === 'error' && (
              <p style={{ margin: '8px 0 0', fontSize: 12, color: '#fb7185' }}>{feedback}</p>
            )}
          </div>
        </div>
      </div>

      {/* Signature HUGE pure words "Space_Tec SOLUTIONS" over dot-matrix banner */}
      <div className="footer-wordmark-band">
        <div className="footer-wordmark-wrap">
          <div className="footer-wordmark-glow" aria-hidden="true" />
          <SpaceTecWordmark glow />
        </div>
      </div>

      <div className="wrap footer-legal">
        <span>© {new Date().getFullYear()} {site.name}. All rights reserved.</span>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <Link href="/privacy" style={{ color: 'var(--text-soft)' }}>Privacy Policy</Link>
          <span aria-hidden="true">·</span>
          <Link href="/terms" style={{ color: 'var(--text-soft)' }}>Terms &amp; Conditions</Link>
          <span aria-hidden="true">·</span>
          <span>{site.location}</span>
        </span>
      </div>
    </footer>
  );
}
