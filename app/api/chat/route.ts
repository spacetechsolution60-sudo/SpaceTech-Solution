import { NextResponse } from 'next/server';
import { founders, projects, services, site } from '@/lib/site';

type BotReply = {
  text: string;
  link?: { label: string; href: string };
};

function answerQuestion(raw: string): BotReply {
  const q = raw.toLowerCase().trim();

  if (/(price|pricing|cost|rate|budget|charge|how much|₹|plan|package)/.test(q)) {
    return {
      text: 'Our transparent plans:\n• Business Website: ₹15,000\n• e-Commerce Website: ₹25,000 (was ₹30,000)\n• Digital Marketing & SEO:\n  - Basic: ₹5,000/mo (12 posters, 8 videos, 5 blogs)\n  - Mid: ₹7,000/mo (20 posters, 12 videos, 15 blogs)\n  - Pro Daily: ₹10,000/mo (30 posters, 15 videos, 30 blogs + SEO)\n• App Development:\n  - E-commerce App + Website Bundle: ₹50,000\n  - Android App (base): ₹50,000\n  - iOS & Android Both: ₹1,00,000',
      link: { label: 'View All Pricing Packages', href: '/pricing' }
    };
  }

  if (/(service|what do you do|build|offer|capabilit|website|web dev|app|mobile|crm|seo|host|logo|design)/.test(q)) {
    if (/(crm)/.test(q)) {
      return {
        text: 'We build custom CRM solutions tailored to your sales & ops workflows—lead capture, visual pipelines, WhatsApp/email alerts, role permissions, invoicing and reporting. Starting from ₹35,000 with full database ownership.',
        link: { label: 'Explore CRM Solutions', href: '/services/crm-solutions' }
      };
    }
    if (/(seo|rank|google|traffic)/.test(q)) {
      return {
        text: 'Our SEO & Digital Growth plans cover technical audits, keyword strategy, on-page optimization, local Google Business growth & Search Console reporting. Recent results: 33.9K clicks & 2.24M impressions! Starting from ₹25,000/month.',
        link: { label: 'Explore SEO Services', href: '/services/seo-services' }
      };
    }
    if (/(app|android|ios|mobile)/.test(q)) {
      return {
        text: 'We build Android, iOS & cross-platform mobile apps with real-time admin dashboards—including SmartGuard, NGTeco Office, ZKBio Zlink, easyTimePro & Cirrus Mobile. Starting from ₹45,000 (4–10 weeks).',
        link: { label: 'Explore App Development', href: '/services/application-development' }
      };
    }
    if (/(logo|brand)/.test(q)) {
      return {
        text: 'We craft distinctive logos, wordmarks, dark/light variations, color palettes & vector files (SVG, PNG, PDF). Starting from ₹5,000 (3–7 days). Bundle with a website for a unified launch!',
        link: { label: 'Explore Logo Designing', href: '/services/logo-designing' }
      };
    }
    if (/(host|domain|ssl|email|server)/.test(q)) {
      return {
        text: 'Managed hosting, domain DNS setup, automated SSL renewals, business email (@yourcompany.in) and backups with 99.95% uptime SLA. Starting from ₹4,500/year with same-day setup.',
        link: { label: 'Explore Hosting Services', href: '/services/hosting-services' }
      };
    }
    const list = services.map((s) => `• ${s.title} (from ${s.startingPrice})`).join('\n');
    return {
      text: `SpaceTec Solutions offers 7 core capabilities under one roof:\n${list}`,
      link: { label: 'Explore All Services', href: '/services' }
    };
  }

  if (/(time|timeline|how long|days|weeks|duration|launch|delivery)/.test(q)) {
    return {
      text: 'Typical delivery timelines:\n• Logo Design: 3 – 7 days\n• Business Website: 7 – 14 days\n• E-commerce Store: 2 – 3 weeks\n• Custom CRM System: 3 – 6 weeks\n• Mobile Application: 4 – 10 weeks\n\nYou get a working demo first before paying the advance.'
    };
  }

  if (/(demo|trust|advance|guarantee|before pay)/.test(q)) {
    return {
      text: 'Our Demo-First Promise: We build and share a working visual demo of your website before asking for the advance payment. Once you love the look and flow and approve it, we complete and launch your full project!',
      link: { label: 'Start with a Free Demo', href: '/contact' }
    };
  }

  if (/(owner|ownership|source code|code|account|lock)/.test(q)) {
    return {
      text: 'You own 100% of everything—your domain, hosting accounts, source code, database and brand assets once final payment is completed. Zero lock-in.'
    };
  }

  if (/(support|maintain|maintenance|after launch|update|bug)/.test(q)) {
    return {
      text: 'Yes! We provide post-launch support, bug fixes, handover training, security updates and optional annual priority maintenance (₹6,000/year) so your website or app always stays fast and secure.'
    };
  }

  if (/(client|portfolio|work|project|example|sample|built)/.test(q)) {
    const sample = projects.slice(0, 6).map((p) => p.name).join(', ');
    return {
      text: `We have delivered 60+ websites & 20+ mobile apps! A few featured clients include: ${sample}, and 11+ more across E-commerce, Food, Travel, Legal, Automotive & Interiors.`,
      link: { label: 'View Full Portfolio', href: '/portfolio' }
    };
  }

  if (/(founder|team|who|about|started|when|story)/.test(q)) {
    const names = founders.map((f) => `${f.name} (${f.role.split('·')[1]?.trim() || 'Co-Founder'})`).join('\n• ');
    return {
      text: `SpaceTec Solutions was founded in ${site.founded} in ${site.location}. Leadership team:\n• ${names}`,
      link: { label: 'Meet the Team', href: '/about' }
    };
  }

  if (/(contact|call|phone|number|email|whatsapp|reach|location|address|office|bengaluru|bangalore)/.test(q)) {
    return {
      text: `You can reach SpaceTec Solutions anytime:\n• Email: ${site.email}\n• Phone: ${site.phones.join(' / ')}\n• Location: ${site.location}\n\nOr submit the Contact Us form and we will reply right away!`,
      link: { label: 'Open Contact Page', href: '/contact' }
    };
  }

  if (/^(hi|hello|hey|good morning|good evening|hii|yo)/.test(q)) {
    return {
      text: 'Hey there! Welcome to SpaceTec Solutions. Ask me about our services, pricing, timelines, demo-first guarantee, portfolio clients, or how to contact our team!'
    };
  }

  return {
    text: 'I can help with SpaceTec services, pricing (starting ₹15,000), timelines, our Demo-First guarantee, code ownership, portfolio clients, support, or contact details. Try tapping one of the quick buttons above or reach us directly on the Contact page!',
    link: { label: 'Talk to Our Team', href: '/contact' }
  };
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const message = String(body?.message ?? '').trim();
    if (!message) {
      return NextResponse.json(
        { ok: false, error: 'Please type a question.' },
        { status: 400 }
      );
    }

    const reply = answerQuestion(message);
    return NextResponse.json({
      ok: true,
      reply: reply.text,
      link: reply.link ?? null,
      timestamp: new Date().toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit'
      })
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Could not process message.' },
      { status: 400 }
    );
  }
}
