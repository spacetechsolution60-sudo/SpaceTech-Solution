import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import FloatingDock from '@/components/FloatingDock';
import LogoIntro from '@/components/LogoIntro';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: 'SpaceTec Solutions | #1 Website, Mobile App & Software Agency in Bangalore',
    template: '%s | SpaceTec Solutions Bangalore'
  },
  description:
    'SpaceTec Solutions is Bangalore’s trusted website development, e-commerce, mobile app, custom CRM, SEO & Google Ads digital marketing agency. Demo-First guarantee, 100% code ownership & fast delivery across Bengaluru and India.',
  keywords: [
    'Bangalore No 1 website agency',
    'best web development company in Bangalore',
    'software agency Bangalore',
    'mobile app development Bangalore',
    'ecommerce website development Bengaluru',
    'custom CRM solutions Bangalore',
    'SEO services Bangalore',
    'Google Ads agency Bangalore',
    'digital marketing company Bengaluru',
    'UI UX design company Bangalore',
    'SpaceTec Solutions'
  ],
  authors: [{ name: 'SpaceTec Solutions', url: site.url }],
  creator: 'SpaceTec Solutions',
  publisher: 'SpaceTec Solutions',
  alternates: { canonical: site.url },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1
    }
  },
  openGraph: {
    title: 'SpaceTec Solutions | #1 Website & Software Agency in Bangalore',
    description:
      'High-converting websites, mobile apps, e-commerce stores, custom CRM, SEO & Google Ads growth engines built in Bengaluru.',
    type: 'website',
    locale: 'en_IN',
    url: site.url,
    siteName: 'SpaceTec Solutions',
    images: [
      {
        url: '/spacetec-orbit-transparent.png',
        width: 1200,
        height: 400,
        alt: 'SpaceTec Solutions — Website & Software Agency Bangalore'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SpaceTec Solutions | #1 Website & Software Agency in Bangalore',
    description:
      'Websites, Mobile Apps, E-commerce, CRM, SEO & Google Ads by SpaceTec Solutions, Bengaluru.',
    images: ['/spacetec-orbit-transparent.png']
  }
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfessionalService',
  name: 'SpaceTec Solutions',
  url: site.url,
  email: site.email,
  telephone: site.phones[0],
  foundingDate: '2025',
  priceRange: '₹₹',
  description:
    'Bangalore’s #1 website development, e-commerce, mobile application, custom CRM, SEO & Google Ads digital marketing agency.',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN'
  },
  areaServed: ['Bengaluru', 'Karnataka', 'India'],
  sameAs: [site.url],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Digital & Software Services',
    itemListElement: [
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Website Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Application Development' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'SEO & Google Ads Digital Marketing' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'CRM Solutions' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Web Designing & Branding' } },
      { '@type': 'Offer', itemOffered: { '@type': 'Service', name: 'Hosting Services' } }
    ]
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body id="top">
        <LogoIntro />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingDock />
      </body>
    </html>
  );
}
