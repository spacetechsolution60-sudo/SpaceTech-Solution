import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Privacy Policy of SpaceTec Solutions explaining how we collect, use, store, protect and handle personal information under applicable Indian data protection laws.',
  alternates: { canonical: '/privacy' }
};

export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero-og">
        <div className="wrap">
          <Link href="/" className="btn btn-ghost btn-sm" style={{ marginBottom: 22 }}>
            <ArrowLeft size={14} /> Back to home
          </Link>
          <span className="eyebrow" style={{ display: 'block' }}>
            Legal · Effective Date: 31 December 2026
          </span>
          <h1>
            Privacy <span className="accent-text">Policy</span>
          </h1>
          <p>
            Website: <a href="https://spacetecsolutions.in/" style={{ color: 'var(--purple-light)' }}>https://spacetecsolutions.in/</a> · Business Name: SpaceTec Solutions
          </p>
        </div>
      </section>

      <section className="section">
        <div className="wrap" style={{ maxWidth: 880 }}>
          <article className="legal-doc">
            <h2>1. Introduction</h2>
            <p>Welcome to SpaceTec Solutions.</p>
            <p>Your privacy is important to us. This Privacy Policy explains how SpaceTec Solutions collects, uses, processes, stores, and protects personal information when you visit our website, contact us, request a project quotation, or use our digital services.</p>
            <p>SpaceTec Solutions provides website development, application development, SEO services, hosting services, CRM solutions, web designing, and logo designing services.</p>
            <p>By using our website or communicating with us, you acknowledge this Privacy Policy.</p>

            <h2>2. Information We Collect</h2>
            <p>We may collect the following categories of information when you interact with our website or services.</p>
            <h3>A. Personal Information</h3>
            <ul>
              <li>Full name</li>
              <li>Email address</li>
              <li>Mobile number</li>
              <li>Company or business name</li>
              <li>Business website URL</li>
              <li>Project requirements</li>
              <li>Service preferences</li>
              <li>Other information voluntarily provided by you</li>
            </ul>
            <h3>B. Technical Information</h3>
            <ul>
              <li>IP address</li>
              <li>Browser type and version</li>
              <li>Device information</li>
              <li>Operating system</li>
              <li>Pages visited</li>
              <li>Date and time of website visits</li>
              <li>Referral sources</li>
              <li>General website usage information</li>
            </ul>
            <h3>C. Communication Information</h3>
            <p>When you contact SpaceTec Solutions through email, telephone, WhatsApp, or website enquiry forms, we may retain relevant communication details to respond to your requests and manage business relationships.</p>

            <h2>3. How We Use Your Information</h2>
            <ul>
              <li>To respond to website enquiries and project requests.</li>
              <li>To provide quotations, proposals, and project demonstrations.</li>
              <li>To deliver website development and application development services.</li>
              <li>To provide SEO, hosting, CRM, and web designing services.</li>
              <li>To communicate project updates, approvals, and delivery information.</li>
              <li>To process payments, invoices, and business transactions.</li>
              <li>To improve website functionality, user experience, and performance.</li>
              <li>To maintain website security and prevent fraudulent activities.</li>
              <li>To comply with applicable legal and regulatory obligations.</li>
              <li>To send promotional communications where permitted and where the required consent or other lawful basis exists.</li>
            </ul>
            <p>We use personal information only for specified and legitimate business purposes, subject to applicable law.</p>

            <h2>4. Demo Requests and Project Enquiries</h2>
            <p>When you request a free demo, website preview, quotation, or project consultation, we may use the information you provide to understand your business requirements, prepare a proposed website or digital solution, contact you regarding your enquiry, share project estimates and service details, and coordinate project discussions and approvals.</p>
            <p>Providing enquiry information does not automatically create a contractual relationship between you and SpaceTec Solutions.</p>

            <h2>5. Cookies and Tracking Technologies</h2>
            <p>Our website may use cookies and similar technologies to improve browsing experience and understand website usage, including essential functionality, performance and analytics, user preferences, traffic measurement, and marketing measurement where applicable.</p>
            <p>You can manage or disable cookies through your browser settings. Disabling certain cookies may affect website functionality. Where required by applicable law, we will obtain consent before using non-essential cookies or tracking technologies.</p>

            <h2>6. Third-Party Services</h2>
            <p>SpaceTec Solutions may use third-party service providers including website hosting providers, domain registration services, analytics providers, payment gateway providers, communication services such as WhatsApp, website plugins and software integrations, and cloud storage and infrastructure providers. These providers may process relevant information according to their own privacy policies and contractual obligations.</p>

            <h2>7. Sharing of Personal Information</h2>
            <p>SpaceTec Solutions does not sell personal information to third parties. We may share relevant information in limited circumstances: with service providers assisting us, with payment providers for authorised transactions, with hosting/infrastructure providers, with professional advisers, with government or law enforcement authorities when legally required, or where necessary to protect legal rights and website security.</p>

            <h2>8. Data Storage and Security</h2>
            <p>We take reasonable technical and organisational measures to protect personal information against unauthorised access, disclosure, alteration, misuse, or destruction—including secure hosting infrastructure, access restrictions, password protection, security monitoring, software updates, data backup procedures, and secure communication practices. However, no internet transmission or electronic storage system can be guaranteed to be completely secure.</p>

            <h2>9. Data Retention</h2>
            <p>We retain personal information only for as long as reasonably necessary to respond to enquiries, manage ongoing projects, maintain business records, process payments and invoices, resolve disputes, and meet legal requirements. When no longer required, we take appropriate steps to delete or anonymise it.</p>

            <h2>10. Your Privacy Rights</h2>
            <p>Subject to applicable Indian data protection laws, you may have rights to request information about how your personal data is processed, request correction of inaccurate or incomplete information, request erasure where legally applicable, withdraw consent where applicable, raise concerns or grievances, and exercise other rights available under law. We may verify your identity before processing certain requests.</p>

            <h2>11. Children&apos;s Privacy</h2>
            <p>Our website and professional services are intended primarily for businesses, professionals, and individuals seeking digital solutions. We do not knowingly seek to collect personal information from children in violation of applicable law.</p>

            <h2>12. External Website Links</h2>
            <p>Our website may contain links to third-party websites, platforms, or services. SpaceTec Solutions does not control the privacy practices or content of external websites. Users should review their policies before sharing personal information.</p>

            <h2>13. International Data Processing</h2>
            <p>Some third-party service providers may process or store information on servers located outside India. Where such processing occurs, we handle personal information in accordance with applicable Indian laws and any applicable restrictions relating to international transfers of personal data.</p>

            <h2>14. Updates to This Privacy Policy</h2>
            <p>We may update this Privacy Policy to reflect changes in our services, website technologies, business practices, or applicable laws. Any updated version will be published on this page with a revised effective date.</p>

            <h2>15. Contact and Grievance Redressal</h2>
            <p>If you have questions, concerns, or requests regarding this Privacy Policy or the handling of your personal information, please contact us:</p>
            <div className="legal-contact-card">
              <b>SpaceTec Solutions</b>
              <p>Website: <a href="https://spacetecsolutions.in/">https://spacetecsolutions.in/</a></p>
              <p>Email: <a href="mailto:info@spacetecsolutions.com">info@spacetecsolutions.com</a></p>
              <p>Phone: <a href="tel:917259335286">+91 7259335286</a></p>
              <p>Subject line: Privacy Policy / Data Protection Request</p>
            </div>

            <h2>16. Governing Law</h2>
            <p>This Privacy Policy shall be interpreted in accordance with applicable laws of India, including applicable data protection and information technology laws. SpaceTec Solutions is committed to respecting your privacy and handling your information responsibly.</p>
          </article>
        </div>
      </section>
    </>
  );
}
