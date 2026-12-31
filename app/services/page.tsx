import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceCards from '@/components/ServiceCards';
import FaqAccordion from '@/components/FaqAccordion';
import RoadmapSection from '@/components/RoadmapSection';

export const metadata: Metadata = {
  title: 'Website, Mobile App, CRM, SEO & Google Ads Services in Bangalore',
  description:
    'Explore SpaceTec Solutions’ 7 core services in Bengaluru: Website Development, Mobile App Development, SEO & Google Ads Digital Marketing, Hosting, Custom CRM, UI/UX Web Designing & Logo Designing.',
  keywords: [
    'website development services Bangalore',
    'mobile app development services Bengaluru',
    'SEO and Google Ads agency Bangalore',
    'custom CRM software Bangalore',
    'logo and web designing Bengaluru'
  ],
  alternates: { canonical: '/services' }
};

export default function ServicesPage() {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <span className="eyebrow">Our capabilities / 01</span>
          <h1>
            Software and design <span className="accent-text">services</span> for your business.
          </h1>
          <p>
            From your first high-converting website to custom mobile apps, CRM
            systems and compounding SEO growth—everything under one connected team.
          </p>
          <div className="hero-chip-row">
            <span className="hero-chip">7 CORE CAPABILITIES</span>
            <span className="hero-chip">DEMO FIRST</span>
            <span className="hero-chip">100% CODE OWNERSHIP</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <ServiceCards />
        </div>
      </section>

      <RoadmapSection />

      <section className="section">
        <div className="wrap">
          <div className="section-header">
            <div>
              <span className="eyebrow">Common questions</span>
              <h2>
                Need help picking the <span className="accent-text">right service?</span>
              </h2>
            </div>
            <Link href="/contact" className="btn btn-purple btn-sm">
              Talk to our team <ArrowRight size={14} />
            </Link>
          </div>
          <FaqAccordion />
        </div>
      </section>
    </>
  );
}
