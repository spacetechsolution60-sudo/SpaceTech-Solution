import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react';
import HeroTypewriter from '@/components/HeroTypewriter';
import ServiceCards from '@/components/ServiceCards';
import PortfolioShowcase from '@/components/PortfolioShowcase';
import RoadmapSection from '@/components/RoadmapSection';
import FaqAccordion from '@/components/FaqAccordion';
import ContactHub from '@/components/ContactHub';
import Reveal from '@/components/Reveal';
import HeroBubbles from '@/components/HeroBubbles';
import AboutShowcase from '@/components/AboutShowcase';
import ProcessStack from '@/components/ProcessStack';
import { marqueeItems, metrics, projects, site } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Bangalore #1 Website & Software Agency | SpaceTec Solutions',
  description:
    'SpaceTec Solutions is Bangalore’s No.1 website development, e-commerce, mobile app, custom CRM, SEO & Google Ads agency. Demo-First guarantee & 100% code ownership.',
  keywords: [
    'Bangalore No 1 website agency',
    'software agency Bangalore',
    'web development company Bengaluru',
    'ecommerce website Bangalore',
    'mobile app developers Bangalore',
    'SEO and Google Ads agency Bangalore'
  ],
  alternates: { canonical: '/' }
};

export default function HomePage() {
  const repeatedMarquee = [...marqueeItems, ...marqueeItems];
  const repeatedClients = [...projects, ...projects];

  return (
    <>
      {/* 1. FULL-BLEED PURPLE NEBULA HERO */}
      <section className="og-hero">
        <div className="hero-nebula" />
        <div className="hero-grid-dots" />
        <HeroBubbles />

        <div className="hero-content">
          <div className="hero-badge">
            <span className="live-pulse" />
            {site.name} · Bengaluru · {site.availability}
          </div>

          <HeroTypewriter />

          <p className="hero-sub">
            SpaceTec Solutions is your technology partner for websites, mobile
            apps, e-commerce stores, CRM systems and SEO growth—crafted with
            precision and launched with our Demo-First guarantee.
          </p>

          <div className="hero-cta-row">
            <Link href="/contact" className="btn btn-primary">
              Start a project
              <span className="btn-icon-circle">
                <ArrowRight size={13} />
              </span>
            </Link>
            <a href="#work" className="btn btn-ghost">
              See our work <ArrowDown size={15} />
            </a>
          </div>
        </div>

        <div className="hero-bottom-meta">
          <span>Web · Mobile · CRM · SEO</span>
          <span>Scroll to explore</span>
          <span>Est. {site.founded} · India</span>
        </div>
      </section>

      {/* 2. KEY METRICS STRIP */}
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

      {/* 3. CONTINUOUS SERVICE MARQUEE */}
      <div className="marquee-band" aria-hidden="true">
        <div className="marquee-track">
          {repeatedMarquee.map((item, i) => (
            <span className="marquee-item" key={`${item}-${i}`}>
              {item} <i>✦</i>
            </span>
          ))}
        </div>
      </div>

      {/* 4. ABOUT / INTRO SPLIT WITH AUTO-CYCLING PIXEL SHOWCASE (ogspace.in) */}
      <section className="section">
        <div className="wrap">
          <AboutShowcase />
        </div>
      </section>

      {/* 5. SERVICES SHOWCASE */}
      <section className="section" id="services" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Our services</span>
              <h2>
                Software and design{' '}
                <span className="accent-text">services</span> for your business
              </h2>
            </div>
            <Link href="/services" className="btn btn-ghost btn-sm">
              View all services <ArrowUpRight size={14} />
            </Link>
          </div>

          <ServiceCards />
        </div>
      </section>

      {/* 6. RECENT WORK THAT IS LIVE TODAY (Top 6 SpaceTec sites) */}
      <section className="section" id="work">
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Our work</span>
              <h2>
                Recent work that is{' '}
                <span className="accent-text">live</span> today
              </h2>
            </div>
            <Link href="/portfolio" className="btn btn-ghost btn-sm">
              All {projects.length} projects <ArrowUpRight size={14} />
            </Link>
          </div>

          <PortfolioShowcase featuredOnly showControls={false} />
        </div>
      </section>

      {/* 7. BUSINESSES THAT TRUST US — DUAL-ROW ANIMATED LOGO MARQUEE */}
      <section className="clients-section">
        <div className="wrap" style={{ marginBottom: 32, textAlign: 'center' }}>
          <span className="eyebrow">Clients</span>
          <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(28px, 3.8vw, 44px)', margin: '10px 0 0', letterSpacing: '-0.03em' }}>
            Businesses that <span className="accent-text">trust</span> us
          </h2>
        </div>

        <div className="clients-fade-wrap">
          <div className="marquee-band" style={{ border: 0, background: 'transparent', padding: '8px 0' }}>
            <div className="marquee-track">
              {repeatedClients.map((p, i) => (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-logo-pill"
                  key={`row1-${p.no}-${i}`}
                >
                  <span
                    className="client-logo-monogram"
                    style={{ background: `linear-gradient(135deg, ${p.palette[0]}, ${p.palette[1]})` }}
                  >
                    {p.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span>{p.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="marquee-band" style={{ border: 0, background: 'transparent', padding: '8px 0' }}>
            <div className="marquee-track reverse">
              {[...repeatedClients].reverse().map((p, i) => (
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="client-logo-pill"
                  key={`row2-${p.no}-${i}`}
                >
                  <span
                    className="client-logo-monogram"
                    style={{ background: `linear-gradient(135deg, ${p.palette[0]}, ${p.palette[1]})` }}
                  >
                    {p.name.slice(0, 2).toUpperCase()}
                  </span>
                  <span>{p.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 8. STACKED COLORED PROCESS CARDS */}
      <section className="section">
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">How we work</span>
              <h2>
                A clear process, <span className="accent-text">start</span> to
                finish
              </h2>
            </div>
            <p>
              Every engagement follows four transparent phases with zero guesswork
              and a working demo before you commit.
            </p>
          </div>

          <ProcessStack />
        </div>
      </section>

      {/* 9. GLOWING 3D WINDING ROADMAP CURVE */}
      <RoadmapSection />

      {/* 9B. WHY SPACETEC IS UNIQUE — PAN-INDIA ON-SITE & ANYTIME SUPPORT */}
      <section className="section" style={{ paddingBottom: 20 }}>
        <div className="wrap">
          <div className="uniqueness-banner">
            <div>
              <span className="eyebrow">Why SpaceTec is #1 in Bangalore &amp; India</span>
              <h2>We work anytime on your schedule — and meet you at your office across India.</h2>
              <p>
                Unlike rigid agencies that hide behind emails, SpaceTec Solutions works
                flexibly based on your preferred timing and travels anywhere in India to
                meet at your office, explain every step briefly, and build with our
                Demo-First guarantee &amp; 100% code ownership.
              </p>
            </div>
            <Link href="/faq" className="btn btn-purple">
              Learn How We Work <ArrowRight size={14} />
            </Link>
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="section">
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Questions &amp; answers</span>
              <h2>
                Frequently asked{' '}
                <span className="accent-text">questions</span>
              </h2>
            </div>
            <p>
              Everything you need to know about our pricing, demo-first promise,
              delivery timelines and post-launch support.
            </p>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* 11. CONTACT HUB CARD */}
      <section className="section" id="contact" style={{ paddingTop: 20 }}>
        <div className="wrap">
          <ContactHub />
        </div>
      </section>
    </>
  );
}
