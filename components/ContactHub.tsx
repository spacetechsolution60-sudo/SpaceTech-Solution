'use client';

import { useEffect, useState, type FormEvent } from 'react';
import emailjs from '@emailjs/browser';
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

// Contact Us form ONLY EmailJS configuration (all 3 IDs are public browser keys by EmailJS design)
const EMAILJS_SERVICE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || 'service_1qwc97e';
const EMAILJS_TEMPLATE_ID =
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || 'template_rmeo1k9';
const EMAILJS_PUBLIC_KEY =
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || '7PdN2fxagoU1c75VH';
const CONTACT_RECEIVER_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_RECEIVER_EMAIL || 'spacetechsolution60@gmail.com';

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
  const [message, setMessage] = useState(
    initialPlan ? `Hi SpaceTec, I am interested in the ${initialPlan} plan.` : ''
  );
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);
  const [emailStatus, setEmailStatus] = useState<'sent' | 'needs_config' | 'failed' | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (initialService) setSelectedService(initialService);
  }, [initialService]);

  const buildSummary = (refId?: string | null) =>
    [
      'Hi SpaceTec Solutions, I would like to discuss a project.',
      refId ? `Reference: #${refId}` : '',
      `Name: ${name || 'Not provided'}`,
      `Phone: ${phone || 'Not provided'}`,
      email ? `Email: ${email}` : '',
      `Service: ${selectedService}`,
      `Budget: ${selectedBudget}`,
      message ? `Details: ${message}` : ''
    ]
      .filter(Boolean)
      .join('\n');

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError('Please enter your name and phone number.');
      return;
    }
    setError('');
    setSubmitting(true);
    setEmailStatus(null);

    let refId = `ST-${Date.now().toString(36).toUpperCase().slice(-6)}`;

    try {
      const res = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          phone,
          email,
          service: selectedService,
          budget: selectedBudget,
          message
        })
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || 'Could not submit enquiry. Please try again.');
        setSubmitting(false);
        return;
      }
      refId = data.referenceId || refId;
      setSubmittedRef(refId);

      // Send email via EmailJS (service_1qwc97e -> spacetechsolution60@gmail.com)
      if (EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY) {
        const submittedAt = new Date().toLocaleString('en-IN', {
          timeZone: 'Asia/Kolkata'
        });
        const formattedMessage = [
          `Reference ID: #${refId}`,
          `Phone / WhatsApp: ${phone}`,
          `Email: ${email || 'Not provided'}`,
          `Service: ${selectedService}`,
          `Budget: ${selectedBudget}`,
          '',
          'Project Details:',
          message || 'No additional details provided.'
        ].join('\n');

        try {
          await emailjs.send(
            EMAILJS_SERVICE_ID,
            EMAILJS_TEMPLATE_ID,
            {
              // Exact variables from your EmailJS "Contact Us" template
              title: `${selectedService} (${selectedBudget}) — #${refId}`,
              name,
              email: email || CONTACT_RECEIVER_EMAIL,
              time: submittedAt,
              message: formattedMessage,
              // Extra fields for convenience
              to_email: CONTACT_RECEIVER_EMAIL,
              phone,
              service: selectedService,
              budget: selectedBudget,
              reference_id: refId
            },
            { publicKey: EMAILJS_PUBLIC_KEY }
          );
          setEmailStatus('sent');
        } catch {
          setEmailStatus('failed');
        }
      } else {
        setEmailStatus('needs_config');
      }
    } catch {
      setError('Network issue — you can still send directly via WhatsApp or Email below.');
    } finally {
      setSubmitting(false);
    }
  };

  const openWhatsApp = () => {
    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(buildSummary(submittedRef))}`,
      '_blank',
      'noopener,noreferrer'
    );
  };

  const openMailto = () => {
    const subject = `New Project Enquiry — ${selectedService} (${name || 'Website Lead'})`;
    window.location.href = `mailto:${CONTACT_RECEIVER_EMAIL}?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(buildSummary(submittedRef))}`;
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
          or SEO growth. We respond fast with a clear plan and demo-first approach.
        </p>

        <div className="contact-quick-list">
          <a href={`mailto:${site.email}`} className="contact-quick-link">
            <span className="left">
              <Mail size={16} style={{ color: 'var(--purple-light)' }} />
              {site.email}
            </span>
            <ArrowUpRight size={15} />
          </a>

          <a
            href={`tel:${site.phoneRaw}`}
            className="contact-quick-link"
          >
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
              Enquiry received — Ref #{submittedRef}
            </div>
            {emailStatus === 'sent' && (
              <p style={{ margin: '0 0 12px' }}>
                Sent to <b>{CONTACT_RECEIVER_EMAIL}</b> via EmailJS. Our team will
                contact you at {phone} shortly!
              </p>
            )}
            {emailStatus === 'needs_config' && (
              <p style={{ margin: '0 0 12px' }}>
                Reference created! Add your EmailJS <code>Template ID</code> &amp;{' '}
                <code>Public Key</code> in <code>.env.local</code> to enable
                silent auto-send via <b>{EMAILJS_SERVICE_ID}</b>, or send now:
              </p>
            )}
            {emailStatus === 'failed' && (
              <p style={{ margin: '0 0 12px' }}>
                Could not auto-send email right now. Please send directly using
                Email or WhatsApp below:
              </p>
            )}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
              <button type="button" onClick={openWhatsApp} className="btn btn-purple btn-sm">
                <MessageCircle size={14} /> Open on WhatsApp
              </button>
              <button type="button" onClick={openMailto} className="btn btn-ghost btn-sm">
                <Mail size={14} /> Email directly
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
              <label htmlFor="hub-phone">Phone / WhatsApp *</label>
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

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 8 }}>
            <button type="submit" className="btn btn-purple" disabled={submitting} style={{ flex: 1 }}>
              {submitting ? 'Sending...' : 'Send Enquiry'}
              <ArrowRight size={15} />
            </button>
            <button type="button" onClick={openWhatsApp} className="btn btn-ghost">
              <MessageCircle size={15} /> WhatsApp
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
