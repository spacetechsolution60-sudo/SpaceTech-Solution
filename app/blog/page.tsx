import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Calendar, Clock, MapPin } from 'lucide-react';
import Reveal from '@/components/Reveal';

export const metadata: Metadata = {
  title: 'Blog & Insights — Web Development, SEO & Software Guides for India',
  description:
    'Read expert guides from SpaceTec Solutions — Bangalore’s #1 web & software agency offering flexible on-site office meetings across all of India, Demo-First delivery & SEO growth.',
  keywords: [
    'web development blog Bangalore',
    'best software agency India',
    'SEO and Google Ads guide Bengaluru',
    'on-site web agency India',
    'SpaceTec Solutions blog'
  ],
  alternates: { canonical: '/blog' }
};

const posts = [
  {
    category: 'WHY SPACETEC',
    date: '31 Dec 2026',
    readTime: '4 min read',
    title: 'Why SpaceTec Works on Your Schedule & Meets at Your Office Anywhere in India',
    excerpt:
      'Unlike typical 9-to-5 agencies hidden behind ticket queues, SpaceTec Solutions adapts to client-preferred timings and travels to your office across India to explain every screen, milestone and strategy face-to-face.'
  },
  {
    category: 'DEMO FIRST',
    date: '28 Dec 2026',
    readTime: '3 min read',
    title: 'How Our Demo-First Website Model Removes Risk for Growing Businesses',
    excerpt:
      'Never pay a blind advance again. See how reviewing a working interactive website concept before confirming advance payment helps founders launch faster with total confidence.'
  },
  {
    category: 'SEO & GOOGLE ADS',
    date: '20 Dec 2026',
    readTime: '5 min read',
    title: 'How We Generated 3.55M+ Impressions & 43K+ Clicks With SEO in Bengaluru',
    excerpt:
      'Inside the technical SEO, local Google Business optimization, high-intent keyword architecture and Google Ads structure behind our verified client Search Console charts.'
  },
  {
    category: 'E-COMMERCE',
    date: '14 Dec 2026',
    readTime: '4 min read',
    title: 'Website vs Custom E-commerce Store: Choosing the Right Launch Stack in 2027',
    excerpt:
      'Comparing ₹15,000 Starter business websites, ₹25,000 online stores and bespoke Next.js builds with payment gateways, shipping sync and WhatsApp checkout.'
  },
  {
    category: 'MOBILE APPS',
    date: '09 Dec 2026',
    readTime: '4 min read',
    title: 'When Should Your Business Build a Mobile App & Admin Dashboard?',
    excerpt:
      'Real lessons from shipping 20+ Android and workforce apps including SmartGuard, NGTeco Office and easyTimePro—knowing when mobile beats a browser.'
  },
  {
    category: 'CRM AUTOMATION',
    date: '02 Dec 2026',
    readTime: '3 min read',
    title: 'Custom CRM vs Monthly SaaS Subscriptions: Total Cost & Ownership',
    excerpt:
      'Stop paying per-seat fees every month for features you never use. A tailored CRM gives your sales team WhatsApp lead capture, pipeline clarity and 100% database ownership.'
  }
];

export default function BlogPage() {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <span className="eyebrow">Blog &amp; insights / SpaceTec Solutions</span>
          <h1>
            Ideas, guides &amp; <span className="accent-text">growth playbooks.</span>
          </h1>
          <p>
            Practical insights on websites, mobile apps, CRM automation, SEO &amp;
            Google Ads from Bangalore&apos;s flexible, pan-India software agency.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          {/* Uniqueness highlight banner */}
          <div className="uniqueness-banner" style={{ marginBottom: 48 }}>
            <div>
              <span className="eyebrow">What makes us #1 in Bangalore &amp; India</span>
              <h2>We work on your time — and meet you at your office anywhere in India.</h2>
              <p>
                Most agencies make you wait through rigid office hours and vague emails.
                SpaceTec Solutions works anytime based on your preferred schedule and
                can visit your office anywhere across India to walk through demos,
                requirements and growth plans face-to-face in clear, simple language.
              </p>
            </div>
            <Link href="/contact" className="btn btn-purple">
              <MapPin size={15} /> Book an Office Visit / Call
            </Link>
          </div>

          <div className="work-grid">
            {posts.map((post, idx) => (
              <Reveal key={post.title} delay={(idx % 3) * 0.06}>
                <article className="founder-card-og" style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                  <span className="eyebrow">{post.category}</span>
                  <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 20, lineHeight: 1.32, margin: '14px 0 12px' }}>
                    {post.title}
                  </h3>
                  <p style={{ fontSize: 13.5, lineHeight: 1.7, color: 'var(--muted)', margin: '0 0 22px' }}>
                    {post.excerpt}
                  </p>
                  <div style={{ marginTop: 'auto', paddingTop: 14, borderTop: '1px solid var(--line-soft)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', font: '500 10.5px DM Mono, monospace', color: 'var(--muted)' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Calendar size={12} /> {post.date}
                    </span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                      <Clock size={12} /> {post.readTime}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>

          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <Link href="/contact" className="btn btn-primary">
              Start your project with us
              <span className="btn-icon-circle"><ArrowRight size={13} /></span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
