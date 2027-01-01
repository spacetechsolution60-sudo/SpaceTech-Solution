import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { pricingPlans } from '@/lib/site';
import PackageTabs from '@/components/PackageTabs';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Website, Digital Marketing & App Pricing in Bangalore',
  description:
    'Transparent pricing in Bengaluru: Business Websites from ₹15,000, Digital Marketing & SEO from ₹5,000/mo (posters, videos & blogs), Android/E-commerce App + Website ₹50,000, and iOS + Android ₹1,00,000.',
  keywords: [
    'website development cost Bangalore',
    'digital marketing packages Bangalore 5000',
    'SEO and social media pricing Bengaluru',
    'ecommerce app and website cost 50000',
    'Android and iOS app cost India 1 lakh'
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
            Choose how you want to <span className="accent-text">build &amp; grow.</span>
          </h1>
          <p>
            Transparent pricing for Websites, Digital Marketing &amp; SEO retainers,
            and Android / iOS Mobile Applications — with our Demo-First guarantee.
          </p>
          <div className="hero-chip-row">
            <span className="hero-chip">WEBSITES FROM ₹15,000</span>
            <span className="hero-chip">MARKETING FROM ₹5,000/MO</span>
            <span className="hero-chip">APPS FROM ₹50,000</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Website Packages</span>
              <h2>
                Launch your <span className="accent-text">website</span> fast
              </h2>
            </div>
            <p>Pay the advance only after reviewing and approving your working demo.</p>
          </div>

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

          {/* Unique Animated Digital Marketing & App Development Package Switcher */}
          <PackageTabs />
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
