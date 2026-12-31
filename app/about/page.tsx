import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Code2,
  MapPin,
  ShieldCheck,
  Smartphone,
  TrendingUp
} from 'lucide-react';
import { founders, metrics, site } from '@/lib/site';
import RoadmapSection from '@/components/RoadmapSection';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Best Web Development Agency in Bangalore | About SpaceTec Solutions',
  description:
    'SpaceTec Solutions is recognized as the best web development & software agency in Bangalore, India. Co-founded by Sanjay & Yeshwanth — building websites, e-commerce stores, Android & iOS apps, custom CRM, SEO & Google Ads with Demo-First delivery & pan-India office meetings.',
  keywords: [
    'best web development agency in Bangalore',
    'Bangalore No 1 website agency',
    'top software agency in Bangalore',
    'website design company Bengaluru',
    'Android and iOS app developers Bangalore',
    'custom CRM solutions India',
    'SEO and Google Ads agency Bangalore',
    'pan India web development agency',
    'SpaceTec Solutions'
  ],
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'Best Web Development Agency in Bangalore | SpaceTec Solutions',
    description:
      'Meet SpaceTec Solutions — Demo-First websites, Android & iOS apps, custom CRM, SEO & Google Ads built in Bengaluru with pan-India office meetings.',
    url: `${site.url}/about`,
    type: 'website'
  }
};

const pillars = [
  {
    icon: ShieldCheck,
    title: 'Demo-First Guarantee',
    desc: 'We build and show a working interactive website demo before you pay the advance. You invest only once you love the design.'
  },
  {
    icon: MapPin,
    title: 'Pan-India Office Meetings',
    desc: 'Based in Bengaluru, we travel across all of India to meet you in person at your office and explain every feature clearly.'
  },
  {
    icon: Clock,
    title: 'Flexible Client-First Hours',
    desc: 'We work anytime based on your preferred schedule—mornings, evenings or weekends—so you never get stuck in ticket queues.'
  },
  {
    icon: Code2,
    title: '100% Code Ownership',
    desc: 'You own your source code, domain, hosting accounts, database and brand assets completely with zero vendor lock-in.'
  },
  {
    icon: Smartphone,
    title: 'Web, Android & iOS + CRM',
    desc: 'One connected engineering team covering fast websites, online stores, Android & iOS apps and custom CRM automation.'
  },
  {
    icon: TrendingUp,
    title: 'Proven SEO & Google Ads',
    desc: 'Backed by real Search Console results—43K+ clicks and 3.55M+ impressions driving measurable leads for Indian brands.'
  }
];

const industries = [
  'E-commerce & D2C',
  'Travel & Fleet Booking',
  'Food & Retail',
  'Legal & Advisory',
  'Education & Coaching',
  'Events & Decor',
  'Home Interiors',
  'Automotive & Used Cars',
  'Security & CCTV',
  'B2B Enterprises',
  'Workforce & Attendance Apps',
  'Nursery & Landscaping'
];

export default function AboutPage() {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <span className="eyebrow">About SpaceTec · Best Web Development Agency in Bangalore</span>
          <h1>
            We build digital <span className="accent-text">growth engines.</span>
          </h1>
          <p>
            SpaceTec Solutions is Bangalore&apos;s best web development, Android &amp; iOS
            app, custom CRM, SEO &amp; Google Ads agency—combining fast modern engineering
            with flexible timings and face-to-face office meetings across India.
          </p>
          <div className="hero-chip-row">
            <span className="hero-chip">BANGALORE #1 WEB AGENCY</span>
            <span className="hero-chip">DEMO FIRST</span>
            <span className="hero-chip">PAN-INDIA OFFICE VISITS</span>
            <span className="hero-chip">21+ LIVE WEBSITES</span>
          </div>
        </div>
      </section>

      <section className="metrics-strip">
        <div className="wrap metrics-grid">
          {metrics.map((m, idx) => (
            <Reveal key={m.label} delay={idx * 0.05} className="metric-cell">
              <b>{m.value}</b>
              <span>{m.label}</span>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="wrap intro-grid">
          <Reveal>
            <span className="eyebrow">Our story</span>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(30px, 4vw, 48px)', lineHeight: 1.1, letterSpacing: '-0.03em', margin: '14px 0 0' }}>
              Founded in {site.founded}.<br />
              <span className="accent-text">Built for what&apos;s next.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <p style={{ fontSize: 17, lineHeight: 1.65, color: 'var(--text)', fontWeight: 500, margin: '0 0 16px' }}>
              We started SpaceTec with a simple conviction: technology should make
              your business move faster, not make daily work complicated.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--muted)', margin: '0 0 14px' }}>
              Every client works directly with our two co-founders—from discovery and
              our Demo-First review right through to launch, Android &amp; iOS apps,
              hosting, CRM automation, SEO and Google Ads growth.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.8, color: 'var(--muted)', margin: 0 }}>
              Whether you are a startup launching your first online store in Bengaluru
              or an established company upgrading operations anywhere in India, we deliver
              high-speed, SEO-engineered digital products built to convert.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap founders-grid-two">
          <Reveal>
            <div className="founder-card-og founder-card-lg">
              <span className="eyebrow">Our Mission</span>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 26, margin: '12px 0 12px' }}>
                Make world-class digital tech <span className="accent-text">simple &amp; honest.</span>
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.78, color: 'var(--muted)', margin: 0 }}>
                To empower Indian startups and growing businesses with fast websites,
                scalable mobile apps, custom CRM systems and data-driven SEO—without
                hidden costs, confusing jargon or blind advance payments.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="founder-card-og founder-card-lg">
              <span className="eyebrow">Our Vision</span>
              <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 26, margin: '12px 0 12px' }}>
                India&apos;s most trusted <span className="accent-text">growth partner.</span>
              </h3>
              <p style={{ fontSize: 14, lineHeight: 1.78, color: 'var(--muted)', margin: 0 }}>
                To become the go-to website development and software agency in Bangalore
                and across India by staying personal, accountable, available on client
                timings and obsessed with measurable business results.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 6 Core Pillars */}
      <section className="section" style={{ borderTop: '1px solid var(--line-soft)' }}>
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Why choose SpaceTec</span>
              <h2>
                Built differently than <span className="accent-text">other agencies.</span>
              </h2>
            </div>
            <p>
              Six commitments that make SpaceTec Solutions the preferred web development
              and software agency in Bengaluru &amp; across India.
            </p>
          </div>

          <div className="work-grid">
            {pillars.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={(idx % 3) * 0.06}>
                  <div className="founder-card-og" style={{ height: '100%' }}>
                    <div className="svc-icon-wrap" style={{ marginBottom: 18 }}>
                      <Icon size={20} />
                    </div>
                    <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 20, margin: '0 0 10px' }}>
                      {item.title}
                    </h3>
                    <p style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--muted)', margin: 0 }}>
                      {item.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Two Co-Founders */}
      <section className="section" style={{ borderTop: '1px solid var(--line-soft)' }}>
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Leadership</span>
              <h2>
                Two co-founders. <span className="accent-text">Serious execution.</span>
              </h2>
            </div>
            <p>
              Combining full-stack web engineering, Android &amp; iOS mobile apps,
              custom CRM systems, UI/UX design, SEO and Google Ads growth.
            </p>
          </div>

          <div className="founders-grid-two">
            {founders.map((f, idx) => (
              <Reveal key={f.name} delay={idx * 0.1}>
                <div className="founder-card-og founder-card-lg">
                  <div className="founder-avatar-og founder-avatar-pulse">{f.initial}</div>
                  <span className="eyebrow" style={{ fontSize: 10 }}>{f.role}</span>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 28, margin: '12px 0 12px' }}>
                    {f.name}
                  </h3>
                  <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--muted)', margin: '0 0 22px' }}>
                    {f.bio}
                  </p>
                  <div className="recent-tags" style={{ marginBottom: 0 }}>
                    {f.skills.map((skill) => (
                      <span key={skill}>{skill}</span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* Industries */}
          <div style={{ marginTop: 58, textAlign: 'center' }}>
            <span className="eyebrow">Industries we serve across India</span>
            <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(24px, 3vw, 34px)', margin: '12px 0 24px' }}>
              Trusted by <span className="accent-text">12+ business sectors</span>
            </h3>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, maxWidth: 920, marginInline: 'auto' }}>
              {industries.map((ind) => (
                <span
                  key={ind}
                  className="hero-chip"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}
                >
                  <CheckCircle2 size={12} /> {ind}
                </span>
              ))}
            </div>
          </div>

          <div className="uniqueness-banner" style={{ marginTop: 52 }}>
            <div>
              <span className="eyebrow">Pan-India &amp; Flexible Timings</span>
              <h2>We meet at your office anywhere in India — on your schedule.</h2>
              <p>
                Unlike rigid agencies, SpaceTec Solutions works anytime based on
                client preference and travels across India to meet in person, walk
                through demos briefly and clearly, and deliver #1 website, app &amp;
                software quality.
              </p>
            </div>
            <Link href="/contact" className="btn btn-purple">
              <MapPin size={15} /> Book a Meeting
            </Link>
          </div>
        </div>
      </section>

      <RoadmapSection />

      <section className="section">
        <div className="wrap" style={{ textAlign: 'center' }}>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(30px, 4vw, 48px)', margin: '0 0 18px', letterSpacing: '-0.03em' }}>
            Your growth story starts <span className="accent-text">here.</span>
          </h2>
          <Link href="/contact" className="btn btn-primary">
            Build with us
            <span className="btn-icon-circle"><ArrowRight size={13} /></span>
          </Link>
        </div>
      </section>
    </>
  );
}
