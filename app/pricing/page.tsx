import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { pricingPlans } from '@/lib/site';
import PricingEstimator from '@/components/PricingEstimator';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Website & E-commerce Pricing in Bangalore (From ₹15,000)',
  description:
    'Transparent website, e-commerce, CRM, mobile app & SEO pricing from Bangalore’s #1 software agency. Pay advance only after approving your working demo.',
  keywords: [
    'website development cost Bangalore',
    'ecommerce website price Bengaluru',
    'affordable web design agency Bangalore',
    'mobile app cost Bangalore'
  ],
  alternates: { canonical: '/pricing' }
};

export default function PricingPage() {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <span className="eyebrow">Pricing / 03</span>
          <h1>
            Choose how you want to <span className="accent-text">build.</span>
          </h1>
          <p>
            Transparent pricing with zero hidden surprises. See the working demo
            before you pay the advance.
          </p>
          <div className="hero-chip-row">
            <span className="hero-chip">DEMO FIRST</span>
            <span className="hero-chip">TRANSPARENT PRICING</span>
            <span className="hero-chip">FULL OWNERSHIP</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="pricing-grid-og">
            {pricingPlans.map((plan, idx) => (
              <Reveal key={plan.name} delay={idx * 0.06}>
                <article className={`price-card-og ${plan.popular ? 'popular' : ''}`}>
                  {plan.popular && <span className="pop-tag">MOST POPULAR</span>}
                  <span className="eyebrow">{plan.kind}</span>
                  <h2>{plan.name}</h2>
                  <p>{plan.desc}</p>

                  <div className="price-val">
                    {plan.oldLabel && <del>{plan.oldLabel}</del>}
                    {plan.priceLabel}
                    {plan.price > 0 && (
                      <small style={{ fontSize: 12, color: 'var(--muted)', fontWeight: 500 }}>
                        {' '}/ project
                      </small>
                    )}
                  </div>

                  <ul className="price-features">
                    {plan.features.map((f) => (
                      <li key={f}>
                        <Check size={15} />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  <p style={{ fontSize: 11.5, color: 'var(--muted)', margin: '0 0 18px' }}>
                    {plan.note}
                  </p>

                  <Link
                    href={`/contact?plan=${encodeURIComponent(plan.name)}`}
                    className={`btn ${plan.popular ? 'btn-purple' : 'btn-ghost'}`}
                    style={{ marginTop: 'auto', width: '100%' }}
                  >
                    Choose {plan.name} <ArrowRight size={14} />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <PricingEstimator />

          <div className="founders-grid" style={{ marginTop: 40, gridTemplateColumns: 'repeat(2, 1fr)' }}>
            <div className="founder-card-og">
              <span className="eyebrow">Application Development</span>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 24, margin: '12px 0 8px' }}>
                Mobile apps built for growth.
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7 }}>
                Android, iOS and cross-platform apps with real-time admin dashboards.
              </p>
              <b style={{ display: 'block', fontSize: 22, color: 'var(--purple-light)', margin: '16px 0' }}>
                Starting from ₹45,000
              </b>
              <Link href="/contact?service=Application+Development" className="btn btn-ghost btn-sm">
                Discuss app <ArrowRight size={14} />
              </Link>
            </div>

            <div className="founder-card-og">
              <span className="eyebrow">SEO &amp; Digital Growth</span>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 24, margin: '12px 0 8px' }}>
                Turn search rankings into leads.
              </h3>
              <p style={{ fontSize: 13.5, color: 'var(--muted)', lineHeight: 1.7 }}>
                Technical SEO, local rankings, keyword strategy and transparent monthly reports.
              </p>
              <b style={{ display: 'block', fontSize: 22, color: 'var(--purple-light)', margin: '16px 0' }}>
                Starting from ₹25,000 / month
              </b>
              <Link href="/contact?service=SEO+Services" className="btn btn-ghost btn-sm">
                Discuss SEO <ArrowRight size={14} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Pricing FAQ</span>
              <h2>
                Clear answers, <span className="accent-text">zero surprises.</span>
              </h2>
            </div>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
