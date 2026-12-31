'use client';

import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowRight,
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
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [message, setMessage] = useState(
    initialPlan ? `Hi SpaceTec, I am interested in the ${initialPlan} plan.` : ''
  );
  const [submitting, setSubmitting] = useState(false);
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
      `Phone: ${phone.trim() || 'Not provided'}`,
      email.trim() ? `Email: ${email.trim()}` : '',
      company.trim() ? `Company: ${company.trim()}` : '',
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

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubmitting(true);

    let refId = `ST-${Date.now().toString(36).toUpperCase().slice(-6)}`;
    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          company: company.trim(),
          service: selectedService,
          budget: selectedBudget,
          message: message.trim()
        })
      });
      const data = await res.json();
      if (res.ok && data.ok && data.referenceId) {
        refId = data.referenceId;
      }
    } catch {
      // Fallback reference ID already created above
    } finally {
      setSubmitting(false);
    }

    setSubmittedRef(refId);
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
          or SEO growth. Share your details and we&apos;ll respond fast with a
          clear plan and demo-first approach.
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
              Enquiry submitted — Ref #{submittedRef}
            </div>
            <p style={{ margin: '0 0 12px' }}>
              Thank you, <b>{name}</b>! We received your enquiry for{' '}
              <b>{selectedService}</b> ({selectedBudget}). Our team will reach out
              on <b>{phone}</b>{email ? ` / ${email}` : ''}.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button
                type="button"
                onClick={() => openWhatsApp(submittedRef)}
                className="btn btn-purple btn-sm"
              >
                <MessageCircle size={14} /> Continue on WhatsApp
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
              <label htmlFor="hub-phone">Phone number *</label>
              <input
                id="hub-phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                required
              />
            </div>
          </div>

          <div className="form-row-2">
            <div className="field">
              <label htmlFor="hub-email">Email address</label>
              <input
                id="hub-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
              />
            </div>
            <div className="field">
              <label htmlFor="hub-company">Company / business name</label>
              <input
                id="hub-company"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="Optional"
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
            className="btn btn-purple"
            disabled={submitting}
            style={{ width: '100%', marginTop: 8 }}
          >
            {submitting ? 'Submitting...' : 'Enquiry Now'}
            <ArrowRight size={16} />
          </button>
        </form>
      </div>
    </div>
  );
}
