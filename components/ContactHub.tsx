'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Copy,
  Mail,
  MessageCircle,
  Phone
} from 'lucide-react';
import { services, site } from '@/lib/site';

const budgets = ['Under ₹15K', '₹15K – ₹30K', '₹30K – ₹60K', '₹60K+', "Let's discuss"];

export default function ContactHub({
  initialService = 'Website Development',
  initialPlan = ''
}: {
  initialService?: string;
  initialPlan?: string;
}) {
  const [selectedService, setSelectedService] = useState(initialService);
  const [selectedBudget, setSelectedBudget] = useState('₹15K – ₹30K');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState(
    initialPlan ? `Hi SpaceTec, I am interested in the ${initialPlan} plan.` : ''
  );
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) setSelectedService(initialService);
  }, [initialService]);

  const buildSummary = (refId?: string | null) =>
    [
      'Hi SpaceTec Solutions! I would like to discuss a project.',
      refId ? `Reference: #${refId}` : '',
      `Name: ${name.trim() || 'Not provided'}`,
      `WhatsApp / Phone: ${phone.trim() || 'Not provided'}`,
      `Service: ${selectedService}`,
      `Budget: ${selectedBudget}`,
      message.trim() ? `Details: ${message.trim()}` : ''
    ]
      .filter(Boolean)
      .join('\n');

  const openWhatsApp = (refId?: string | null) => {
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      buildSummary(refId)
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and WhatsApp / phone number.');
      return;
    }
    setError('');

    const refId = `ST-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    setSubmittedRef(refId);

    // Open WhatsApp immediately in the same user click gesture (no popup block!)
    openWhatsApp(refId);
  };

  const copyDetails = async () => {
    try {
      await navigator.clipboard.writeText(buildSummary(submittedRef));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="contact-hub">
      <div className="contact-hub-left">
        <span className="eyebrow">Start a project</span>
        <h2>
          Have a project in mind?
          <br />
          Let&apos;s <span className="accent-text">build</span> it.
        </h2>
        <p>
          Tell us what you want to launch—website, online store, mobile app, CRM
          or SEO growth. Send your enquiry straight to our WhatsApp for an instant
          reply &amp; demo-first plan.
        </p>

        <div className="contact-quick-list">
          <a href={`mailto:${site.email}`} className="contact-quick-link">
            <span className="left">
              <Mail size={16} style={{ color: 'var(--purple-light)' }} />
              {site.email}
            </span>
            <ArrowUpRight size={15} />
          </a>

          <a href={`tel:${site.phoneRaw}`} className="contact-quick-link">
            <span className="left">
              <Phone size={15} style={{ color: 'var(--purple-light)' }} />
              {site.phone}
            </span>
            <ArrowUpRight size={15} />
          </a>

          <a
            href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
              'Hi SpaceTec Solutions, I would like to discuss a project.'
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-quick-link whatsapp"
          >
            <span className="left">
              <MessageCircle size={17} />
              Chat directly on WhatsApp
            </span>
            <ArrowUpRight size={15} />
          </a>
        </div>
      </div>

      <div className="contact-form-panel">
        {submittedRef && (
          <div className="form-success-box">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, marginBottom: 6 }}>
              <CheckCircle2 size={17} />
              Enquiry ready — Ref #{submittedRef}
            </div>
            <p style={{ margin: '0 0 12px' }}>
              WhatsApp opened with your enquiry details for <b>{site.phone}</b>.
              If it didn&apos;t open automatically, tap below:
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                onClick={() => openWhatsApp(submittedRef)}
                className="btn btn-sm"
                style={{ background: '#25d366', color: '#fff' }}
              >
                <MessageCircle size={14} /> Send on WhatsApp
              </button>
              <button type="button" onClick={copyDetails} className="btn btn-ghost btn-sm">
                <Copy size={14} /> {copied ? 'Copied!' : 'Copy details'}
              </button>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="field">
            <label>What are we building?</label>
            <div className="chip-selector">
              {services.map((s) => (
                <button
                  key={s.slug}
                  type="button"
                  className={`sel-chip ${selectedService === s.title ? 'active' : ''}`}
                  onClick={() => setSelectedService(s.title)}
                >
                  {s.shortTitle}
                </button>
              ))}
            </div>
          </div>

          <div className="field">
            <label>Estimated budget</label>
            <div className="chip-selector">
              {budgets.map((b) => (
                <button
                  key={b}
                  type="button"
                  className={`sel-chip ${selectedBudget === b ? 'active' : ''}`}
                  onClick={() => setSelectedBudget(b)}
                >
                  {b}
                </button>
              ))}
            </div>
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="hub-name">Your name *</label>
              <input
                id="hub-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your full name"
                required
              />
            </div>
            <div className="field">
              <label htmlFor="hub-phone">WhatsApp / phone *</label>
              <input
                id="hub-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>
          </div>

          <div className="field">
            <label htmlFor="hub-message">Tell us about your project</label>
            <textarea
              id="hub-message"
              rows={3}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Share your goals, reference sites, or timeline..."
            />
          </div>

          {error && <p className="form-error-msg">{error}</p>}

          <button
            type="submit"
            className="btn"
            style={{
              width: '100%',
              marginTop: 8,
              background: 'linear-gradient(120deg, #25d366 0%, #16a34a 100%)',
              color: '#ffffff',
              boxShadow: '0 10px 28px rgba(37, 211, 102, 0.35)'
            }}
          >
            <MessageCircle size={17} /> Send Enquiry on WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
}
