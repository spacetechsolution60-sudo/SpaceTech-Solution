import type { Metadata } from 'next';
import ContactHub from '@/components/ContactHub';
import FaqAccordion from '@/components/FaqAccordion';

export const metadata: Metadata = {
  title: 'Contact Us — Hire Bangalore’s #1 Website & Software Agency',
  description:
    'Contact SpaceTec Solutions in Bengaluru for websites, mobile apps, e-commerce stores, custom CRM, SEO & Google Ads. Instant quote via form or WhatsApp.',
  keywords: [
    'contact SpaceTec Solutions',
    'hire web developer Bangalore',
    'software agency contact Bengaluru'
  ],
  alternates: { canonical: '/contact' }
};

export default function ContactPage({
  searchParams
}: {
  searchParams: { plan?: string; service?: string };
}) {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <span className="eyebrow">Contact us / 05</span>
          <h1>
            Let&apos;s build something <span className="accent-text">great.</span>
          </h1>
          <p>
            Share your idea, pick your service and budget, and get a fast reply
            with a clear timeline and demo-first plan.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ContactHub
            initialService={searchParams.service || 'Website Development'}
            initialPlan={searchParams.plan || ''}
          />
        </div>
      </section>

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Before you reach out</span>
              <h2>
                Frequently asked <span className="accent-text">questions</span>
              </h2>
            </div>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
