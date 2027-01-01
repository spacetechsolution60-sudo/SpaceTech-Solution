import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import PortfolioShowcase from '@/components/PortfolioShowcase';
import { appProjects, seoStats } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Portfolio — 21+ Live Websites, Mobile Apps, SEO & Google Ads Results',
  description:
    'Explore 21 live client websites, 5 mobile apps, and real Google Search Console & Google Ads performance results (43K+ clicks, 3.55M+ impressions) by SpaceTec Solutions Bangalore.',
  keywords: [
    'SpaceTec Solutions portfolio',
    'web design portfolio Bangalore',
    'SEO results Bangalore',
    'Google Ads results agency Bengaluru',
    'digital marketing case studies India',
    'mobile app portfolio Bengaluru'
  ],
  alternates: { canonical: '/portfolio' }
};

export default function PortfolioPage() {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <span className="eyebrow">Selected work / 02</span>
          <h1>
            Work that <span className="accent-text">speaks for itself.</span>
          </h1>
          <p>
            Websites, e-commerce platforms, mobile applications, SEO &amp; Google Ads
            digital marketing campaigns built by Bangalore&apos;s trusted software agency.
          </p>
          <div className="hero-chip-row">
            <span className="hero-chip">22 LIVE WEBSITES</span>
            <span className="hero-chip">5 MOBILE APPS</span>
            <span className="hero-chip">3.55M+ IMPRESSIONS</span>
            <span className="hero-chip">SEO &amp; GOOGLE ADS</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">01 / Websites</span>
              <h2>
                Digital experiences <span className="accent-text">that work.</span>
              </h2>
            </div>
            <p>Filter by industry, search any client, or click any card for an instant quick-view preview.</p>
          </div>
          <PortfolioShowcase showControls />
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--line-soft)' }}>
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">02 / Applications</span>
              <h2>
                Built beyond <span className="accent-text">the browser.</span>
              </h2>
            </div>
            <p>Mobile applications engineered for real-world workforce and operations teams.</p>
          </div>

          <div className="apps-grid">
            {appProjects.map((app) => (
              <div className="app-card-og" key={app.name}>
                <div className="app-icon-og">{app.initial}</div>
                <span className="eyebrow" style={{ fontSize: 9 }}>{app.category}</span>
                <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 16, margin: '8px 0 8px' }}>
                  {app.name}
                </h3>
                <p style={{ fontSize: 12, lineHeight: 1.6, color: 'var(--muted)', margin: 0 }}>
                  {app.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ borderTop: '1px solid var(--line-soft)' }}>
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">03 / Digital Marketing · SEO &amp; Google Ads</span>
              <h2>
                Visibility backed <span className="accent-text">by data.</span>
              </h2>
            </div>
            <p>
              Real Google Search Console &amp; Google Ads growth campaigns delivering
              measurable clicks, rankings and high-intent enquiries for Bangalore businesses.
            </p>
          </div>

          <div className="seo-grid">
            {seoStats.map((stat) => (
              <div className="seo-stat-card" key={stat.label}>
                <span className="eyebrow">{stat.label}</span>
                <b>{stat.value}</b>
                <small>{stat.delta}</small>
              </div>
            ))}
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 20 }}>
            <div className="seo-chart-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <span className="eyebrow">Campaign 01 · Search Performance</span>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 18, margin: '5px 0 0' }}>
                    33.9K Clicks · 2.24M Impressions
                  </h3>
                </div>
                <span className="svc-metric-pill">CTR 1.5% · Pos 11.7</span>
              </div>
              <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid var(--line-soft)', background: '#fff' }}>
                <img
                  src="/seo/gsc-report-1.jpg"
                  alt="Google Search Console performance showing 33.9K clicks and 2.24M impressions"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>

            <div className="seo-chart-card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
                <div>
                  <span className="eyebrow">Campaign 02 · Growth Performance</span>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 18, margin: '5px 0 0' }}>
                    9.16K Clicks · 1.31M Impressions
                  </h3>
                </div>
                <span className="svc-metric-pill">CTR 0.7% · Pos 13.2</span>
              </div>
              <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid var(--line-soft)', background: '#fff' }}>
                <img
                  src="/seo/gsc-report-2.jpg"
                  alt="Google Search Console performance showing 9.16K clicks and 1.31M impressions"
                  style={{ width: '100%', height: 'auto', display: 'block' }}
                />
              </div>
            </div>
          </div>

          {/* BMK Travels 2-Month Google Ads Proof Card */}
          <div className="seo-chart-card" style={{ marginTop: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 10 }}>
              <div>
                <span className="eyebrow">Google Ads · 2-Month Campaign Result</span>
                <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 20, margin: '5px 0 0' }}>
                  BMK Travels — 774 Clicks · 17.9K Impressions · Enquiries Generated
                </h3>
              </div>
              <span className="svc-metric-pill">Avg. CPC ₹31.63 · Spend ₹24.5K</span>
            </div>
            <div className="seo-grid" style={{ marginBottom: 16 }}>
              <div className="seo-stat-card">
                <span className="eyebrow">Clicks</span>
                <b>774</b>
                <small>High-intent travel leads</small>
              </div>
              <div className="seo-stat-card">
                <span className="eyebrow">Impressions</span>
                <b>17.9K</b>
                <small>2-month search reach</small>
              </div>
              <div className="seo-stat-card">
                <span className="eyebrow">Avg. CPC</span>
                <b>₹31.63</b>
                <small>Optimized bidding</small>
              </div>
              <div className="seo-stat-card">
                <span className="eyebrow">Total Spend</span>
                <b>₹24.5K</b>
                <small>Oct 2026 – Jan 2027</small>
              </div>
            </div>
            <div style={{ borderRadius: 12, overflow: 'hidden', border: '1px solid var(--line-soft)', background: '#fff' }}>
              <img
                src="/seo/bmk-google-ads.png"
                alt="BMK Travels Google Ads 2-month performance showing 774 clicks, 17.9K impressions, ₹31.63 avg CPC and ₹24.5K cost"
                style={{ width: '100%', height: 'auto', display: 'block' }}
              />
            </div>
          </div>

          <div style={{ marginTop: 40, textAlign: 'center' }}>
            <Link href="/contact?service=SEO+Services" className="btn btn-primary">
              Grow with SEO &amp; Google Ads
              <span className="btn-icon-circle"><ArrowRight size={13} /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
