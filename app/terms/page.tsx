import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Terms and Conditions',
  description:
    'Terms and Conditions governing access to and use of SpaceTec Solutions website, demo-first projects, payments, refunds, SEO & digital services.',
  alternates: { canonical: '/terms' }
};

export default function TermsPage() {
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
            Terms and <span className="accent-text">Conditions</span>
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
            <p>Welcome to SpaceTec Solutions. These Terms and Conditions govern your access to and use of our website, services, and digital solutions.</p>
            <p>SpaceTec Solutions provides professional website development, application development, SEO services, hosting services, CRM solutions, web designing, and logo designing services to individuals, startups, and businesses.</p>
            <p>By accessing our website, submitting an enquiry, requesting a demo, or purchasing our services, you agree to these Terms and Conditions.</p>
            <p>If you do not agree with these terms, please discontinue using our website and services.</p>

            <h2>2. Our Services</h2>
            <p>SpaceTec Solutions offers the following digital services:</p>
            <ul>
              <li><strong>Website Development:</strong> Business websites, e-commerce websites, custom websites, and responsive web solutions.</li>
              <li><strong>Application Development:</strong> Custom web applications and software solutions.</li>
              <li><strong>SEO Services:</strong> Search engine optimization, website optimization, keyword research, and digital visibility improvements.</li>
              <li><strong>Hosting Services:</strong> Website hosting, server configuration, maintenance, and related infrastructure services.</li>
              <li><strong>CRM Solutions:</strong> Customer relationship management systems and business workflow solutions.</li>
              <li><strong>Web Designing:</strong> UI/UX design, website layouts, and responsive interface design.</li>
              <li><strong>Logo Designing:</strong> Brand identity, logo concepts, and visual design services.</li>
            </ul>
            <p>The exact scope, deliverables, timelines, pricing, and technical requirements will be agreed upon separately for each project.</p>

            <h2>3. Demo and Project Approval Policy</h2>
            <p>SpaceTec Solutions follows a demo-first approach wherever applicable.</p>
            <ul>
              <li>Clients may request a website concept, preview, or working demo based on their requirements.</li>
              <li>The demo is intended to help clients evaluate the proposed design and direction.</li>
              <li>Project development will proceed after the client approves the proposed scope and commercial terms.</li>
              <li>Any additional features, revisions, or changes outside the agreed scope may require additional charges.</li>
              <li>Demo availability, functionality, and delivery conditions will be communicated before work begins.</li>
              <li>A demo does not automatically include ownership or unrestricted use of the underlying source code, design assets, or development materials.</li>
            </ul>

            <h2>4. Pricing and Payments</h2>
            <ul>
              <li>Service prices will be communicated through quotations, proposals, invoices, or written agreements.</li>
              <li>Payment terms, advance amounts, milestones, and outstanding balances will be agreed upon before the relevant development work begins.</li>
              <li>Clients must make payments through the payment methods approved by SpaceTec Solutions.</li>
              <li>Any additional work outside the original project scope may be charged separately.</li>
              <li>Applicable taxes and statutory charges will be communicated wherever relevant.</li>
              <li>Delayed payments may affect project schedules, delivery, hosting continuity, or access to services, subject to applicable agreements and law.</li>
            </ul>

            <h2>5. Project Timeline and Delivery</h2>
            <ul>
              <li>Project timelines depend on the scope, complexity, client approvals, and availability of required content and materials.</li>
              <li>Clients are responsible for providing accurate information, content, images, documents, credentials, and feedback required for project completion.</li>
              <li>Delays caused by missing information, delayed approvals, third-party services, or circumstances beyond our reasonable control may affect the agreed delivery schedule.</li>
            </ul>

            <h2>6. Revisions and Changes</h2>
            <ul>
              <li>SpaceTec Solutions will provide revisions according to the scope agreed upon with the client.</li>
              <li>Requests that significantly change the approved design, functionality, technology, or project requirements may be treated as additional work.</li>
              <li>Any additional charges or timeline changes will be communicated to the client before proceeding.</li>
            </ul>

            <h2>7. Refund and Cancellation Policy</h2>
            <p>SpaceTec Solutions aims to maintain transparency and client satisfaction throughout the project.</p>
            <ul>
              <li>Cancellation requests must be submitted in writing.</li>
              <li>Refund eligibility will depend on the agreed project terms, work completed, resources committed, and applicable law.</li>
              <li>Where a refund applies, the amount and processing conditions will be determined according to the written agreement and applicable legal requirements.</li>
              <li>Work already completed, approved milestones, third-party expenses, and non-recoverable costs may be considered when calculating an eligible refund, subject to applicable law.</li>
              <li>If a client is dissatisfied with a completed project, we will make reasonable efforts to understand the concerns and work toward an appropriate resolution.</li>
              <li>Nothing in this policy limits any consumer rights or remedies available under applicable law.</li>
            </ul>

            <h2>8. Client Responsibilities</h2>
            <p>Clients agree to:</p>
            <ul>
              <li>Provide accurate project information and requirements.</li>
              <li>Supply content and materials that they are legally entitled to use.</li>
              <li>Ensure that supplied images, text, logos, and documents do not violate third-party rights.</li>
              <li>Review and approve designs, content, and project milestones within reasonable timeframes.</li>
              <li>Make payments according to the agreed schedule.</li>
              <li>Avoid using our services for illegal, fraudulent, misleading, or prohibited activities.</li>
              <li>Maintain the confidentiality of their account credentials and access details.</li>
            </ul>
            <p>SpaceTec Solutions is not responsible for delays or issues caused by inaccurate or incomplete information supplied by clients.</p>

            <h2>9. Intellectual Property Rights</h2>
            <p>Unless otherwise agreed in writing:</p>
            <ul>
              <li>SpaceTec Solutions retains rights to its pre-existing code, development frameworks, reusable components, internal tools, methodologies, and proprietary resources.</li>
              <li>Ownership or licensing of final project deliverables will be determined by the applicable project agreement and payment conditions.</li>
              <li>Third-party software, fonts, plugins, themes, stock images, and open-source components remain subject to their respective licence terms.</li>
              <li>Clients must not copy, reproduce, distribute, or commercially exploit SpaceTec Solutions&apos; website content, branding, or proprietary materials without permission.</li>
            </ul>

            <h2>10. SEO and Digital Marketing Disclaimer</h2>
            <p>SpaceTec Solutions provides SEO and digital marketing services intended to improve online visibility and website performance. However:</p>
            <ul>
              <li>Search engine rankings are controlled by independent search engines.</li>
              <li>Rankings, traffic, leads, and conversions cannot be guaranteed.</li>
              <li>Search engine algorithms and indexing policies may change.</li>
              <li>Results depend on competition, website quality, content, industry, and external factors.</li>
            </ul>
            <p>We do not promise specific Google rankings, traffic levels, or business results unless expressly agreed in a valid written contract.</p>

            <h2>11. Hosting and Third-Party Services</h2>
            <ul>
              <li>Certain projects may depend on third-party hosting providers, domain registrars, payment gateways, plugins, APIs, software platforms, or other external services.</li>
              <li>Such services may have separate terms, fees, privacy policies, availability limitations, and technical requirements.</li>
              <li>SpaceTec Solutions is not responsible for interruptions, changes, or failures caused by third-party providers beyond our reasonable control. Any support or maintenance responsibilities will be governed by the applicable service agreement.</li>
            </ul>

            <h2>12. Limitation of Liability</h2>
            <p>To the extent permitted by applicable law, SpaceTec Solutions will not be responsible for indirect, incidental, special, or consequential losses arising from the use of our website or services.</p>
            <p>Nothing in these Terms excludes liability that cannot legally be excluded, including liability arising from fraud, wilful misconduct, or other non-excludable obligations.</p>

            <h2>13. Privacy and Data Protection</h2>
            <p>We respect your privacy and handle personal information in accordance with our <Link href="/privacy" style={{ color: 'var(--purple-light)' }}>Privacy Policy</Link> and applicable Indian data protection laws.</p>
            <p>Please read our Privacy Policy to understand how information is collected, used, stored, and protected.</p>

            <h2>14. Website Availability and Security</h2>
            <p>We make reasonable efforts to maintain website availability and security. However, uninterrupted access cannot be guaranteed. We may update, modify, suspend, or discontinue website features when necessary for maintenance, security, technical improvements, or business requirements.</p>

            <h2>15. Changes to These Terms</h2>
            <p>SpaceTec Solutions reserves the right to update these Terms and Conditions from time to time. Changes will be published on this page with an updated effective date. Continued use of our website or services after changes take effect will be subject to the revised terms, to the extent permitted by law.</p>

            <h2>16. Governing Law and Jurisdiction</h2>
            <p>These Terms and Conditions are governed by the laws of India. Subject to applicable consumer protection laws and mandatory jurisdictional requirements, disputes shall be subject to the jurisdiction of competent courts in Bengaluru, Karnataka.</p>

            <h2>17. Contact Information</h2>
            <p>For questions about these Terms and Conditions, contact us:</p>
            <div className="legal-contact-card">
              <b>SpaceTec Solutions</b>
              <p>Website: <a href="https://spacetecsolutions.in/">https://spacetecsolutions.in/</a></p>
              <p>Email: <a href="mailto:info@spacetecsolutions.com">info@spacetecsolutions.com</a></p>
              <p>Phone: <a href="tel:917259335286">+91 7259335286</a></p>
              <p style={{ marginTop: 10, color: 'var(--text-soft)' }}>We appreciate your trust in SpaceTec Solutions.</p>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
