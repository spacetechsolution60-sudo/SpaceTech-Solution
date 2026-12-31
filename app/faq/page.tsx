import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin } from 'lucide-react';
import FaqAccordion from '@/components/FaqAccordion';
import { faqs } from '@/lib/site';

export const metadata: Metadata = {
  title: 'FAQ — Questions About SpaceTec Solutions Bangalore & Pan-India Services',
  description:
    'Frequently asked questions about SpaceTec Solutions’ flexible hours, pan-India in-office meetings, Demo-First guarantee, website pricing, mobile apps, SEO & code ownership.',
  keywords: [
    'SpaceTec Solutions FAQ',
    'website development FAQ Bangalore',
    'pan India web agency office visit',
    'demo first web agency India'
  ],
  alternates: { canonical: '/faq' }
};

const extendedFaqs = [
  {
    q: 'Do you meet clients in-person at their office across India?',
    a: 'Yes! Unlike typical online-only agencies, SpaceTec Solutions travels across Bengaluru and all of India to meet you directly at your office, understand your business hands-on, and explain every design, feature and timeline briefly and clearly.'
  },
  {
    q: 'What are your working hours?',
    a: 'We work flexibly anytime based on client preference—early mornings, evenings, or weekends when needed—so founders and busy business owners can review demos and get fast support without waiting.'
  },
  {
    q: 'What makes SpaceTec Solutions different from other web agencies in Bangalore & India?',
    a: 'Three big promises: (1) Demo-First guarantee — approve a working demo before paying advance, (2) Flexible timings & pan-India in-office meetings to explain everything clearly, and (3) 100% code, domain & account ownership with transparent pricing.'
  },
  ...faqs
];

export default function FaqPage() {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <span className="eyebrow">Frequently asked questions</span>
          <h1>
            Clear answers, <span className="accent-text">zero guesswork.</span>
          </h1>
          <p>
            Everything you need to know about working with SpaceTec Solutions—our
            flexible client-first schedule, pan-India office visits, pricing, timelines
            and Demo-First guarantee.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <FaqAccordion items={extendedFaqs} />

          <div className="uniqueness-banner" style={{ marginTop: 54 }}>
            <div>
              <span className="eyebrow">Prefer a direct conversation?</span>
              <h2>We&apos;re available anytime — online or at your office.</h2>
              <p>
                Whether you are in Bengaluru or anywhere across India, book a free
                consultation and we&apos;ll walk you through a tailored plan and demo.
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary">
              <MapPin size={15} /> Book Free Consultation <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
