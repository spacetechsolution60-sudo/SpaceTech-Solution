'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { services, type ServiceItem } from '@/lib/site';
import Reveal from './Reveal';

type ServiceTheme = {
  accent: string;
  tint: string;
  border: string;
  tags: string[];
};

const themeMap: Record<string, ServiceTheme> = {
  'website-development': {
    accent: '#a855f7',
    tint: 'rgba(168, 85, 247, 0.12)',
    border: 'rgba(168, 85, 247, 0.34)',
    tags: ['Next.js & React', 'Mobile friendly', 'Online payments']
  },
  'application-development': {
    accent: '#38bdf8',
    tint: 'rgba(56, 189, 248, 0.1)',
    border: 'rgba(56, 189, 248, 0.32)',
    tags: ['Android & iOS', 'Admin panel', 'Store release']
  },
  'seo-services': {
    accent: '#10b981',
    tint: 'rgba(16, 185, 129, 0.1)',
    border: 'rgba(16, 185, 129, 0.3)',
    tags: ['Technical SEO', 'Local rankings', 'Search Console']
  },
  'hosting-services': {
    accent: '#818cf8',
    tint: 'rgba(129, 140, 248, 0.1)',
    border: 'rgba(129, 140, 248, 0.32)',
    tags: ['99.95% uptime', 'Auto SSL', 'Business email']
  },
  'crm-solutions': {
    accent: '#34d399',
    tint: 'rgba(52, 211, 153, 0.1)',
    border: 'rgba(52, 211, 153, 0.3)',
    tags: ['Lead pipeline', 'Workflow automation', 'WhatsApp alerts']
  },
  'web-designing': {
    accent: '#fb923c',
    tint: 'rgba(251, 146, 60, 0.1)',
    border: 'rgba(251, 146, 60, 0.32)',
    tags: ['Figma prototypes', 'Design system', 'Dark & light UI']
  },
  'logo-designing': {
    accent: '#e879f9',
    tint: 'rgba(232, 121, 249, 0.1)',
    border: 'rgba(232, 121, 249, 0.32)',
    tags: ['Vector SVG', 'Brand kit', 'All variations']
  }
};

function ServiceAnimatedStage({ slug, accent }: { slug: string; accent: string }) {
  if (slug === 'website-development') {
    return (
      <div className="wf-stage wf-web">
        <div className="wf-browser">
          <div className="wf-browser-dots">
            <i style={{ background: '#a855f7' }} />
            <i style={{ background: '#64748b' }} />
            <i style={{ background: '#64748b' }} />
            <span className="wf-url-bar" />
          </div>
          <div className="wf-web-grid">
            <div className="wf-web-lines">
              <i className="w1" />
              <i className="w2" />
              <i className="w3" />
              <i className="w4" />
            </div>
            <div className="wf-web-search">
              <span className="wf-search-glass" />
              <span className="wf-search-bar" />
            </div>
          </div>
          <span className="wf-pulse-dot" style={{ background: accent }} />
        </div>
      </div>
    );
  }

  if (slug === 'application-development') {
    return (
      <div className="wf-stage wf-apps">
        <div className="wf-phone">
          <span className="wf-notch" />
          <div className="wf-ph-top" style={{ background: '#38bdf8' }} />
          <div className="wf-ph-mid">
            <i />
            <i />
          </div>
          <div className="wf-ph-btn" style={{ background: '#38bdf8' }} />
        </div>
        <div className="wf-sync-line" />
        <div className="wf-phone wf-phone-r">
          <span className="wf-notch wide" />
          <div className="wf-ph-top" style={{ background: '#38bdf8' }} />
          <div className="wf-ph-mid">
            <i />
            <i />
          </div>
          <div className="wf-ph-btn" style={{ background: '#38bdf8' }} />
        </div>
      </div>
    );
  }

  if (slug === 'crm-solutions') {
    return (
      <div className="wf-stage wf-crm">
        <div className="wf-node-code">&lt;/&gt;</div>
        <div className="wf-crm-hub" />
        <div className="wf-crm-branches">
          <svg viewBox="0 0 110 120" fill="none" className="wf-branch-svg">
            <path d="M0 60 C35 60, 40 20, 110 20" stroke="#34d399" strokeWidth="2.5" strokeDasharray="6 6" className="wf-dash-anim" />
            <path d="M0 60 L110 60" stroke="#34d399" strokeWidth="2.5" strokeDasharray="6 6" className="wf-dash-anim" />
            <path d="M0 60 C35 60, 40 100, 110 100" stroke="#34d399" strokeWidth="2.5" strokeDasharray="6 6" className="wf-dash-anim" />
          </svg>
          <div className="wf-crm-targets">
            <div className="wf-target-card"><span>▦</span><b>✓</b></div>
            <div className="wf-target-card"><span>◬</span><b>✓</b></div>
            <div className="wf-target-card"><span>◉</span><b>✓</b></div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'web-designing') {
    return (
      <div className="wf-stage wf-design">
        <div className="wf-design-board">
          <div className="wf-swatches">
            <i style={{ background: '#fb923c' }} />
            <i style={{ background: '#e879f9' }} />
            <i style={{ background: '#fde047' }} />
            <i style={{ background: '#38bdf8' }} />
            <i style={{ background: '#f8fafc' }} />
          </div>
          <div className="wf-design-body">
            <div className="wf-design-text">
              <i className="t1" />
              <i className="t2" />
              <i className="t3" />
            </div>
            <div className="wf-design-controls">
              <div className="wf-pill-row">
                <span className="solid" />
                <span className="outline" />
              </div>
              <div className="wf-toggle-pill">
                <i />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (slug === 'seo-services') {
    return (
      <div className="wf-stage wf-seo">
        <div className="wf-chart-box">
          {[32, 46, 38, 62, 56, 78, 92].map((h, i) => (
            <span
              key={i}
              className="wf-seo-bar"
              style={{
                height: `${h}%`,
                animationDelay: `${i * 0.14}s`
              }}
            />
          ))}
        </div>
        <span className="wf-seo-badge">+210% IMPRESSIONS</span>
      </div>
    );
  }

  if (slug === 'hosting-services') {
    return (
      <div className="wf-stage wf-host">
        <div className="wf-rack">
          {[0, 1, 2].map((r) => (
            <div className="wf-blade" key={r}>
              <i className="led" style={{ animationDelay: `${r * 0.35}s` }} />
              <span className="bar" />
              <span className="mini" />
            </div>
          ))}
        </div>
        <span className="wf-seo-badge" style={{ color: '#a5b4fc', borderColor: 'rgba(129,140,248,0.4)' }}>
          99.95% UPTIME
        </span>
      </div>
    );
  }

  // logo-designing
  return (
    <div className="wf-stage wf-logo">
      <div className="wf-bezier-ring">
        <span className="wf-bezier-core">S</span>
        <i className="wf-handle h1" />
        <i className="wf-handle h2" />
      </div>
    </div>
  );
}

function ServiceCard({ s, index }: { s: ServiceItem; index: number }) {
  const theme = themeMap[s.slug] ?? {
    accent: '#a855f7',
    tint: 'rgba(168, 85, 247, 0.1)',
    border: 'rgba(168, 85, 247, 0.32)',
    tags: ['Modern stack', 'Responsive', 'Support']
  };

  return (
    <Reveal delay={index * 0.04}>
      <Link
        href={`/services/${s.slug}`}
        className="og-svc-card"
        style={{
          ['--svc-accent' as string]: theme.accent,
          ['--svc-tint' as string]: theme.tint,
          ['--svc-border' as string]: theme.border
        }}
      >
        <div className="og-svc-preview">
          <span className="og-svc-pill">
            <i style={{ background: theme.accent }} />
            {s.no} · {s.tag}
          </span>
          <ServiceAnimatedStage slug={s.slug} accent={theme.accent} />
        </div>

        <div className="og-svc-body">
          <h3>{s.title}</h3>
          <p>{s.desc}</p>

          <div className="og-svc-tags">
            {theme.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>

          <div className="og-svc-foot">
            <span>Explore {s.title}</span>
            <ArrowRight size={15} />
          </div>
        </div>
      </Link>
    </Reveal>
  );
}

export default function ServiceCards({ limit }: { limit?: number }) {
  const list = limit ? services.slice(0, limit) : services;
  return (
    <div className="services-grid-og">
      {list.map((s, idx) => (
        <ServiceCard key={s.slug} s={s} index={idx} />
      ))}
    </div>
  );
}
