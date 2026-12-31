import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, Check, Clock, MessageCircle } from 'lucide-react';
import { services, site } from '@/lib/site';
import FaqAccordion from '@/components/FaqAccordion';
import Reveal from '@/components/Reveal';

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({
  params
}: {
  params: { slug: string };
}): Metadata {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) return { title: 'Service' };
  return {
    title: `${service.title} in Bangalore | SpaceTec Solutions`,
    description: `${service.desc} Starting from ${service.startingPrice} in Bengaluru with our Demo-First guarantee.`,
    keywords: [
      `${service.title} Bangalore`,
      `best ${service.shortTitle} company Bengaluru`,
      'SpaceTec Solutions',
      'software agency Bangalore'
    ],
    alternates: { canonical: `/services/${service.slug}` }
  };
}

export default function ServiceDetailPage({
  params
}: {
  params: { slug: string };
}) {
  const service = services.find((s) => s.slug === params.slug);
  if (!service) notFound();

  const waLink = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
    `Hi SpaceTec Solutions, I am interested in ${service.title}.`
  )}`;

  const otherServices = services.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <Link
            href="/services"
            className="btn btn-ghost btn-sm"
            style={{ marginBottom: 24 }}
          >
            <ArrowLeft size={14} /> Back to services
          </Link>

          <span className="eyebrow" style={{ display: 'block' }}>
            {service.no} / {service.tag}
          </span>
          <h1>{service.title}</h1>
          <p>{service.detail}</p>

          <div className="hero-chip-row">
            <span className="hero-chip">FROM {service.startingPrice}</span>
            <span className="hero-chip" style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <Clock size={12} /> {service.timeline}
            </span>
            <span className="hero-chip">{service.previewLabel}: {service.previewMetric}</span>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 30 }}>
            <Link
              href={`/contact?service=${encodeURIComponent(service.title)}`}
              className="btn btn-primary"
            >
              Start this project
              <span className="btn-icon-circle">
                <ArrowRight size={13} />
              </span>
            </Link>
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
              <MessageCircle size={15} /> Discuss on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap intro-grid" style={{ alignItems: 'start' }}>
          <Reveal>
            <span className="eyebrow">What&apos;s included</span>
            <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 'clamp(28px, 3.6vw, 42px)', margin: '12px 0 22px', letterSpacing: '-0.03em' }}>
              Everything delivered <span className="accent-text">end to end</span>
            </h2>
            <p style={{ fontSize: 14, lineHeight: 1.75, color: 'var(--muted)' }}>
              {service.desc}
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="contact-form-panel" style={{ padding: 30 }}>
              <ul className="price-features" style={{ borderTop: 0, paddingTop: 0, marginBottom: 0 }}>
                {service.deliverables.map((d) => (
                  <li key={d} style={{ fontSize: 14 }}>
                    <Check size={17} />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      {service.faqs.length > 0 && (
        <section className="section" style={{ paddingTop: 20 }}>
          <div className="wrap">
            <div className="section-header">
              <div>
                <span className="eyebrow">Service FAQ</span>
                <h2>
                  Quick answers about <span className="accent-text">{service.shortTitle}</span>
                </h2>
              </div>
            </div>
            <FaqAccordion items={service.faqs} />
          </div>
        </section>
      )}

      <section className="section" style={{ paddingTop: 10 }}>
        <div className="wrap">
          <span className="eyebrow">Explore more</span>
          <h3 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 28, margin: '10px 0 24px' }}>
            Other capabilities you might need
          </h3>
          <div className="founders-grid">
            {otherServices.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="founder-card-og">
                <span className="eyebrow">{o.no} / {o.tag}</span>
                <h4 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: 21, margin: '12px 0 8px' }}>
                  {o.title}
                </h4>
                <p style={{ fontSize: 13, color: 'var(--muted)', lineHeight: 1.65, margin: 0 }}>
                  {o.desc}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
