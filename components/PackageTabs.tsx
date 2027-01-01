'use client';

import { useState } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Megaphone, Smartphone } from 'lucide-react';

type Pkg = {
  id: string;
  badge?: string;
  kind: string;
  name: string;
  price: string;
  period: string;
  accent: string;
  highlights?: { value: string; label: string }[];
  desc: string;
  features: string[];
  queryName: string;
  popular?: boolean;
};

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
      { value: 'Android', label: 'Native / Hybrid' },
      { value: 'API', label: 'Backend' },
      { value: 'Play', label: 'Store Ready' }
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

function PlanGrid({ plans }: { plans: Pkg[] }) {
  return (
    <div className="pricing-grid-og">
      {plans.map((plan, idx) => (
        <motion.article
          key={plan.id}
          className={`pkg-card ${plan.popular ? 'popular' : ''}`}
          style={{ ['--pkg-accent' as string]: plan.accent }}
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.42, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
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
            {plan.price}
            <small>{plan.period}</small>
          </div>

          {plan.highlights && (
            <div className="pkg-highlights">
              {plan.highlights.map((h) => (
                <div key={h.label} className="pkg-hl-box">
                  <b style={{ color: plan.accent }}>{h.value}</b>
                  <span>{h.label}</span>
                </div>
              ))}
            </div>
          )}

          <ul className="price-features">
            {plan.features.map((f) => (
              <li key={f}>
                <Check size={15} style={{ color: plan.accent }} />
                <span>{f}</span>
              </li>
            ))}
          </ul>

          <Link
            href={`/contact?plan=${encodeURIComponent(plan.queryName)}`}
            className={`btn ${plan.popular ? 'btn-purple' : 'btn-ghost'}`}
            style={{ width: '100%', marginTop: 'auto' }}
          >
            Choose {plan.name} <ArrowRight size={14} />
          </Link>
        </motion.article>
      ))}
    </div>
  );
}

export default function PackageTabs() {
  const [tab, setTab] = useState<'digital' | 'apps'>('digital');

  return (
    <div className="pkg-tabs-section">
      <div className="pkg-tabs-header">
        <div>
          <span className="eyebrow">Growth &amp; Mobile Packages</span>
          <h2>
            Transparent <span className="accent-text">Digital Marketing</span> &amp;{' '}
            <span className="accent-text">App</span> pricing
          </h2>
          <p>
            Switch between monthly SEO &amp; social media retainers and complete Android
            / iOS application development bundles.
          </p>
        </div>

        <div className="pkg-tab-switch" role="tablist" aria-label="Package categories">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'digital'}
            className={`pkg-tab-btn ${tab === 'digital' ? 'active' : ''}`}
            onClick={() => setTab('digital')}
          >
            {tab === 'digital' && (
              <motion.span
                layoutId="pkgTabPill"
                className="pkg-tab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <Megaphone size={15} />
            <span>Digital Marketing</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'apps'}
            className={`pkg-tab-btn ${tab === 'apps' ? 'active' : ''}`}
            onClick={() => setTab('apps')}
          >
            {tab === 'apps' && (
              <motion.span
                layoutId="pkgTabPill"
                className="pkg-tab-pill"
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              />
            )}
            <Smartphone size={15} />
            <span>App Development</span>
          </button>
        </div>
      </div>

      <AnimatePresence mode="wait">
        {tab === 'digital' ? (
          <motion.div
            key="digital"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <PlanGrid plans={digitalMarketingPlans} />
          </motion.div>
        ) : (
          <motion.div
            key="apps"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            <PlanGrid plans={appPlans} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
