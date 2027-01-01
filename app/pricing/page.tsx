import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Check, Globe, Megaphone, Smartphone } from 'lucide-react';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Website, Digital Marketing & App Pricing in Bangalore',
  description:
    'Transparent pricing in Bengaluru: Business Websites from ₹15,000, Digital Marketing & SEO from ₹5,000/mo (posters, videos & blogs), E-commerce App + Website ₹50,000, Android App ₹50,000, and iOS + Android ₹1,00,000.',
  keywords: [
    'website development cost Bangalore',
    'digital marketing packages Bangalore 5000',
    'SEO and social media pricing Bengaluru',
    'ecommerce app and website cost 50000',
    'Android and iOS app cost India 1 lakh'
  ],
  alternates: { canonical: '/pricing' }
};

type Pkg = {
  id: string;
  badge?: string;
  kind: string;
  name: string;
  oldPrice?: string;
  price: string;
  period: string;
  accent: string;
  desc: string;
  highlights: { value: string; label: string }[];
  features: string[];
  note?: string;
  queryName: string;
  popular?: boolean;
};

const websitePlans: Pkg[] = [
  {
    id: 'web-basic',
    kind: 'BUSINESS WEBSITE · STARTER',
    name: 'Basic',
    price: '₹15,000',
    period: '/ project',
    accent: '#818cf8',
    desc: 'Everything you need to launch a fast, credible online presence for your business.',
    highlights: [
      { value: '5', label: 'Pages' },
      { value: '5', label: 'Emails' },
      { value: 'SSL', label: 'Included' }
    ],
    features: [
      'Domain & managed cloud hosting',
      'SSL certificate included',
      '5 custom-designed responsive pages',
      'Social media & WhatsApp integration',
      '5 professional business emails',
      'SEO-friendly structure & metadata'
    ],
    note: 'Additional pages at ₹500 / page',
    queryName: 'Basic Website (₹15,000)'
  },
  {
    id: 'web-ecom',
    badge: 'MOST POPULAR',
    kind: 'ONLINE STORE · E-COMMERCE',
    name: 'e-Commerce Standard',
    oldPrice: '₹30,000',
    price: '₹25,000',
    period: '/ project',
    accent: '#a855f7',
    popular: true,
    desc: 'A complete online store engineered to help your business sell smoothly 24/7.',
    highlights: [
      { value: '15', label: 'Pages' },
      { value: '100', label: 'Products' },
      { value: 'Pay', label: 'Gateway' }
    ],
    features: [
      'Domain, hosting & SSL included',
      'Up to 15 pages & 100 products',
      'Payment gateway integration',
      'Shipping integration & order alerts',
      'Social media & WhatsApp chat',
      '5 business emails & SEO ready'
    ],
    note: 'Product uploads confirmed during scoping',
    queryName: 'e-Commerce Standard (₹25,000)'
  },
  {
    id: 'web-custom',
    badge: 'BESPOKE',
    kind: 'FULLY CUSTOM · ENTERPRISE',
    name: 'Customized Website',
    price: "Let's Talk",
    period: 'custom quote',
    accent: '#38bdf8',
    desc: 'Tailored web platforms, CRM workflows, portals and bespoke solutions built for scale.',
    highlights: [
      { value: 'Custom', label: 'UI / UX' },
      { value: 'CRM', label: 'Ready' },
      { value: '100%', label: 'Owned' }
    ],
    features: [
      'Custom React / Next.js architecture',
      'Bespoke UI/UX & smooth animations',
      'Advanced features & API integrations',
      'Business automation & CRM setup',
      'Technical SEO & speed tuning',
      'Scalable cloud infrastructure'
    ],
    note: 'Custom quote tailored to your exact scope',
    queryName: 'Customized Website'
  }
];

const digitalMarketingPlans: Pkg[] = [
  {
    id: 'dm-basic',
    kind: 'DIGITAL MARKETING · STARTER',
    name: 'Basic',
    price: '₹5,000',
    period: '/ month',
    accent: '#a855f7',
    desc: 'Consistent social media presence and foundational SEO to start building reach and enquiries.',
    highlights: [
      { value: '12', label: 'Posters' },
      { value: '8', label: 'Videos' },
      { value: '5', label: 'Blogs' }
    ],
    features: [
      'Complete SEO optimization included',
      'Social media handling (posting & captions)',
      '12 custom branded posters / month',
      '8 short reels / promotional videos',
      '5 SEO-optimized blog articles',
      'Monthly progress check-in'
    ],
    queryName: 'Digital Marketing Basic (₹5,000/mo)'
  },
  {
    id: 'dm-mid',
    badge: 'MOST POPULAR',
    kind: 'DIGITAL MARKETING · GROWTH',
    name: 'Mid Package',
    price: '₹7,000',
    period: '/ month',
    accent: '#c084fc',
    popular: true,
    desc: 'Accelerated content volume and stronger search rankings built for growing brands.',
    highlights: [
      { value: '20', label: 'Posters' },
      { value: '12', label: 'Videos' },
      { value: '15', label: 'Blogs' }
    ],
    features: [
      'Social media handling & engagement',
      '20 custom branded posters / month',
      '12 reels / promotional videos',
      '15 SEO-optimized blog articles',
      'On-page & local SEO growth',
      'Weekly progress updates'
    ],
    queryName: 'Digital Marketing Mid (₹7,000/mo)'
  },
  {
    id: 'dm-pro',
    badge: 'BEST RESULTS',
    kind: 'DIGITAL MARKETING · DAILY',
    name: 'Pro Daily',
    price: '₹10,000',
    period: '/ month',
    accent: '#34d399',
    desc: 'Maximum visibility with daily posting, heavy video output, 30 SEO blogs and complete management.',
    highlights: [
      { value: '30', label: 'Posters' },
      { value: '15', label: 'Videos' },
      { value: '30', label: 'Blogs' }
    ],
    features: [
      'Daily posting & full social media handling',
      '30 custom branded posters / month',
      '15 reels / promotional videos',
      '30 SEO-optimized blog articles',
      'Complete technical, local & on-page SEO',
      'Search Console & analytics reporting'
    ],
    queryName: 'Digital Marketing Pro (₹10,000/mo)'
  }
];

const appPlans: Pkg[] = [
  {
    id: 'app-ecom-bundle',
    badge: 'BEST VALUE',
    kind: 'APP + WEBSITE BUNDLE',
    name: 'E-commerce App + Website',
    price: '₹50,000',
    period: '/ project',
    accent: '#a855f7',
    popular: true,
    desc: 'Complete online selling ecosystem — get both an Android e-commerce app and matching website included.',
    highlights: [
      { value: 'Android', label: 'App' },
      { value: '+ Web', label: 'Store' },
      { value: 'Admin', label: 'Panel' }
    ],
    features: [
      'E-commerce Android application included',
      'Matching e-commerce website included',
      'Product catalog, cart & smooth checkout',
      'Payment gateway & order tracking',
      'Single synced admin dashboard',
      '100% source code ownership'
    ],
    queryName: 'E-commerce App + Website Bundle (₹50,000)'
  },
  {
    id: 'app-android',
    kind: 'ANDROID ONLY · BASE',
    name: 'Android App',
    price: '₹50,000',
    period: 'starting',
    accent: '#38bdf8',
    desc: 'Custom Android mobile application engineered around your business workflow and customers.',
    highlights: [
      { value: 'Android', label: 'App' },
      { value: 'API', label: 'Backend' },
      { value: 'Play', label: 'Store' }
    ],
    features: [
      'Custom Android app base architecture',
      'Modern responsive UI/UX screens',
      'REST API & cloud database setup',
      'Auth, notifications & core features',
      'Google Play Store release support',
      '100% source code ownership'
    ],
    queryName: 'Android App Base (₹50,000)'
  },
  {
    id: 'app-dual',
    badge: 'FULL PLATFORM',
    kind: 'ANDROID + IOS · BOTH',
    name: 'iOS & Android Apps',
    price: '₹1,00,000',
    period: '/ project',
    accent: '#fb923c',
    desc: 'Launch simultaneously on both Google Play and the Apple App Store with one connected backend.',
    highlights: [
      { value: 'Android', label: 'Included' },
      { value: 'iOS', label: 'Included' },
      { value: 'Synced', label: 'Admin' }
    ],
    features: [
      'Both Android & iOS mobile applications',
      'Single synced backend & admin panel',
      'Push notifications, auth & analytics',
      'Play Store & Apple App Store release',
      'Priority QA & performance tuning',
      '100% code & store account ownership'
    ],
    queryName: 'iOS & Android Both Apps (₹1,00,000)'
  }
];

function UnifiedPlanGrid({ plans }: { plans: Pkg[] }) {
  return (
    <div className="pricing-grid-og">
      {plans.map((plan, idx) => (
        <Reveal key={plan.id} delay={idx * 0.06} className="pkg-reveal-fill">
          <article
            className={`pkg-card price-card-og ${plan.popular ? 'popular' : ''}`}
            style={{ ['--pkg-accent' as string]: plan.accent }}
          >
            {plan.badge && (
              <span className="pkg-badge" style={{ background: plan.accent }}>
                {plan.badge}
              </span>
            )}

            <span className="eyebrow" style={{ color: plan.accent }}>
              {plan.kind}
            </span>
            <h3>{plan.name}</h3>
            <p className="pkg-desc">{plan.desc}</p>

            <div className="pkg-price">
              {plan.oldPrice && (
                <del
                  style={{
                    fontSize: 16,
                    color: 'var(--muted)',
                    fontWeight: 500,
                    marginRight: 10
                  }}
                >
                  {plan.oldPrice}
                </del>
              )}
              {plan.price}
              <small>{plan.period}</small>
            </div>

            <div className="pkg-highlights">
              {plan.highlights.map((h) => (
                <div key={h.label} className="pkg-hl-box">
                  <b style={{ color: plan.accent }}>{h.value}</b>
                  <span>{h.label}</span>
                </div>
              ))}
            </div>

            <ul className="price-features">
              {plan.features.map((f) => (
                <li key={f}>
                  <Check size={15} style={{ color: plan.accent }} />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {plan.note && (
              <p style={{ fontSize: 11.5, color: 'var(--muted)', margin: '0 0 18px' }}>
                {plan.note}
              </p>
            )}

            <Link
              href={`/contact?plan=${encodeURIComponent(plan.queryName)}`}
              className={`btn ${plan.popular ? 'btn-purple' : 'btn-ghost'}`}
              style={{ width: '100%', marginTop: 'auto' }}
            >
              Choose {plan.name} <ArrowRight size={14} />
            </Link>
          </article>
        </Reveal>
      ))}
    </div>
  );
}

export default function PricingPage() {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <span className="eyebrow">Pricing / 03</span>
          <h1>
            Transparent pricing to <span className="accent-text">build &amp; grow.</span>
          </h1>
          <p>
            Three clear, separate package categories — Websites, Digital Marketing &amp;
            SEO, and Android / iOS Mobile Applications — with our Demo-First guarantee.
          </p>

          <div className="hero-chip-row">
            <a href="#websites" className="hero-chip pkg-jump-chip">
              <Globe size={13} /> 01 · Websites
            </a>
            <a href="#digital-marketing" className="hero-chip pkg-jump-chip">
              <Megaphone size={13} /> 02 · Digital Marketing
            </a>
            <a href="#app-development" className="hero-chip pkg-jump-chip">
              <Smartphone size={13} /> 03 · App Development
            </a>
          </div>
        </div>
      </section>

      {/* 01 WEBSITE PACKAGES */}
      <section className="section" id="websites">
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">01 · Website Packages</span>
              <h2>
                Launch your <span className="accent-text">website</span> fast
              </h2>
            </div>
            <p>Pay the advance only after reviewing and approving your working demo.</p>
          </div>
          <UnifiedPlanGrid plans={websitePlans} />
        </div>
      </section>

      {/* 02 DIGITAL MARKETING & SEO PACKAGES */}
      <section
        className="section"
        id="digital-marketing"
        style={{ borderTop: '1px solid var(--line-soft)' }}
      >
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">02 · Digital Marketing &amp; SEO</span>
              <h2>
                Grow reach with <span className="accent-text">monthly</span> marketing
              </h2>
            </div>
            <p>
              Consistent posters, promotional videos, SEO blogs and complete social media
              handling built to drive real enquiries every month.
            </p>
          </div>
          <UnifiedPlanGrid plans={digitalMarketingPlans} />
        </div>
      </section>

      {/* 03 APPLICATION DEVELOPMENT PACKAGES */}
      <section
        className="section"
        id="app-development"
        style={{ borderTop: '1px solid var(--line-soft)' }}
      >
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">03 · Application Development</span>
              <h2>
                Build <span className="accent-text">Android &amp; iOS</span> apps
              </h2>
            </div>
            <p>
              Launch your business on Google Play and the Apple App Store with complete
              source code ownership and synced admin panels.
            </p>
          </div>
          <UnifiedPlanGrid plans={appPlans} />
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--line-soft)' }}>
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
