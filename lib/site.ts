export const site = {
  name: 'SpaceTec Solutions',
  shortName: 'SpaceTec',
  wordmarkA: 'Space',
  wordmarkB: '_Tec',
  tagline: 'We build digital experiences that move businesses forward.',
  email: 'info@spacetecsolutions.in',
  alternateEmail: 'info@spacetecsolutions.com',
  phones: ['+91 72593 35286'],
  phone: '+91 72593 35286',
  phoneRaw: '917259335286',
  whatsapp: '917259335286',
  location: 'Bengaluru, Karnataka, India',
  url: 'https://spacetecsolutions.in',
  founded: '2025',
  availability: 'Available for new projects'
};

export const heroWords = [
  'websites',
  'mobile apps',
  'online stores',
  'CRM systems',
  'SEO growth'
];

export const metrics = [
  { value: '100%', label: 'Code ownership is yours' },
  { value: '4', label: 'Clear steps from idea to launch' },
  { value: 'Weekly', label: 'Progress updates' },
  { value: 'Free', label: 'First consultation' }
];

export const marqueeItems = [
  'WEBSITE DEVELOPMENT',
  'MOBILE APPS',
  'ONLINE STORES',
  'CRM SOLUTIONS',
  'SEO & GROWTH',
  'HOSTING & CLOUD',
  'UI / UX DESIGN',
  'LOGO & BRANDING'
];

export type ServiceItem = {
  no: string;
  slug: string;
  title: string;
  shortTitle: string;
  tag: string;
  icon: string;
  desc: string;
  detail: string;
  timeline: string;
  startingPrice: string;
  previewLabel: string;
  previewMetric: string;
  deliverables: string[];
  faqs: { q: string; a: string }[];
};

export const services: ServiceItem[] = [
  {
    no: '01',
    slug: 'website-development',
    title: 'Website Development',
    shortTitle: 'Websites',
    tag: 'DEVELOPMENT',
    icon: 'globe',
    desc: 'High-performance, responsive websites engineered to convert visitors into customers and give your business an unforgettable online presence.',
    detail: 'Business websites, e-commerce stores, landing pages, corporate portals and custom Next.js web experiences built for speed, SEO and long-term scale.',
    timeline: '7 – 21 days',
    startingPrice: '₹15,000',
    previewLabel: 'LIGHTHOUSE SCORE',
    previewMetric: '99 / 100',
    deliverables: [
      'Custom responsive UI built in React / Next.js',
      'Mobile-first layouts across every screen size',
      'Technical SEO & Open Graph metadata setup',
      'WhatsApp, forms & analytics integration',
      'SSL, domain & fast cloud deployment',
      'Post-launch bug fixes & handover training'
    ],
    faqs: [
      { q: 'Will I see a design before paying the advance?', a: 'Yes. We share a working demo first so you can review the look, feel and flow before confirming the advance.' },
      { q: 'Can I update text and images later?', a: 'Yes, we can either hand over clean editable structures or manage ongoing updates for you with our support plan.' }
    ]
  },
  {
    no: '02',
    slug: 'application-development',
    title: 'Application Development',
    shortTitle: 'Mobile Apps',
    tag: 'TECHNOLOGY',
    icon: 'smartphone',
    desc: 'Scalable Android, iOS and custom web applications built around your daily workflows, customers and real-world business operations.',
    detail: 'From customer-facing mobile apps to internal operations dashboards, booking systems and biometric/attendance integrations, we engineer reliable software that ships.',
    timeline: '4 – 10 weeks',
    startingPrice: '₹45,000',
    previewLabel: 'ACTIVE APPS',
    previewMetric: '20+ Live',
    deliverables: [
      'Android & cross-platform mobile applications',
      'Admin panel & real-time analytics dashboard',
      'Secure REST APIs & cloud database setup',
      'Push notifications, auth & role permissions',
      'Play Store / App Store release support',
      'Maintenance & version upgrade roadmap'
    ],
    faqs: [
      { q: 'Do you build both Android and web admin panels?', a: 'Yes. Most business apps include a mobile app plus a web dashboard so your team can manage users, orders or reports in real time.' },
      { q: 'Who owns the source code?', a: 'You own 100% of your project source code, store accounts and production data once final payment is completed.' }
    ]
  },
  {
    no: '03',
    slug: 'seo-services',
    title: 'SEO Services',
    shortTitle: 'SEO & Growth',
    tag: 'GROWTH',
    icon: 'trending',
    desc: 'Data-backed search engine optimization that boosts Google rankings, captures high-intent leads and compounds organic traffic month after month.',
    detail: 'Technical audits, keyword architecture, on-page optimization, local Google Business Profile growth, content strategy and Search Console performance tracking.',
    timeline: 'Monthly retainer',
    startingPrice: '₹25,000/mo',
    previewLabel: 'AVG. IMPRESSIONS',
    previewMetric: '2.24M+',
    deliverables: [
      'Full technical SEO & Core Web Vitals audit',
      'High-intent keyword research & mapping',
      'On-page meta, schema & internal link optimization',
      'Local SEO & Google Business Profile growth',
      'Authority content & landing page strategy',
      'Weekly / monthly Search Console reporting'
    ],
    faqs: [
      { q: 'How soon do SEO results start showing?', a: 'Technical fixes improve indexing within weeks; strong competitive keyword rankings typically compound over 3 to 6 months.' },
      { q: 'Do you share real Search Console reports?', a: 'Yes. You get transparent clicks, impressions, average position and CTR reports directly from Google Search Console.' }
    ]
  },
  {
    no: '04',
    slug: 'hosting-services',
    title: 'Hosting Services',
    shortTitle: 'Hosting',
    tag: 'INFRASTRUCTURE',
    icon: 'server',
    desc: 'Fast, secure, managed hosting and domain infrastructure that keeps your website and business email running with 99.9% uptime.',
    detail: 'Domain registration, DNS setup, managed cloud hosting, SSL certificates, professional business email, automated backups and proactive security monitoring.',
    timeline: 'Same-day setup',
    startingPrice: '₹4,500/yr',
    previewLabel: 'UPTIME SLA',
    previewMetric: '99.95%',
    deliverables: [
      'Managed cloud hosting & CDN configuration',
      'Domain connection & DNS optimization',
      'Automated SSL certificate renewals',
      'Business email accounts (@yourcompany.in)',
      'Regular backups & one-click recovery',
      'Uptime monitoring & security patching'
    ],
    faqs: [
      { q: 'Can you migrate my existing site?', a: 'Yes. We handle zero-downtime migrations from older hosts, including DNS, SSL and email cutover.' },
      { q: 'Are SSL and backups included?', a: 'Yes, every managed hosting plan includes SSL certificates and scheduled automated backups.' }
    ]
  },
  {
    no: '05',
    slug: 'crm-solutions',
    title: 'CRM Solutions',
    shortTitle: 'CRM Systems',
    tag: 'BUSINESS SYSTEMS',
    icon: 'layers',
    desc: 'Custom CRM software built to organize leads, automate follow-ups, track sales pipelines and give your team total operational clarity.',
    detail: 'Tailored customer management platforms with lead capture, WhatsApp/email reminders, role-based staff views, invoicing, reporting dashboards and automation workflows.',
    timeline: '3 – 6 weeks',
    startingPrice: '₹35,000',
    previewLabel: 'WORKFLOW SYNC',
    previewMetric: 'Real-time',
    deliverables: [
      'Lead capture & visual sales pipeline stages',
      'Customer profiles, notes & follow-up logs',
      'Role-based access for sales, ops & admins',
      'Automated reminders & status notifications',
      'Exportable revenue & team performance reports',
      'Custom integrations with website forms & WhatsApp'
    ],
    faqs: [
      { q: 'Why build a custom CRM instead of buying SaaS?', a: 'A custom CRM matches your exact workflow with zero per-seat monthly bloat and full ownership of your customer database.' },
      { q: 'Can it connect directly to our website enquiry form?', a: 'Yes. Every new website lead flows straight into your CRM pipeline with instant alerts.' }
    ]
  },
  {
    no: '06',
    slug: 'web-designing',
    title: 'Web Designing',
    shortTitle: 'UI / UX Design',
    tag: 'DESIGN',
    icon: 'sparkles',
    desc: 'Modern, conversion-focused UI/UX design crafted with bold typography, crisp hierarchy, dark/light aesthetics and fluid micro-interactions.',
    detail: 'We turn raw ideas into high-contrast Figma prototypes, design systems, interactive landing pages and responsive interfaces users genuinely enjoy navigating.',
    timeline: '5 – 14 days',
    startingPrice: '₹12,000',
    previewLabel: 'CONVERSION FOCUS',
    previewMetric: 'UI / UX',
    deliverables: [
      'Wireframes & user journey architecture',
      'High-fidelity desktop & mobile Figma screens',
      'Reusable color, typography & component system',
      'Interactive clickable prototype for review',
      'Dark & light mode visual specifications',
      'Developer-ready assets & design handoff'
    ],
    faqs: [
      { q: 'Can you redesign my existing outdated website?', a: 'Yes. We audit your current site and create a fresh, high-converting redesign while keeping your brand identity strong.' },
      { q: 'How many revision rounds are included?', a: 'We work collaboratively during the demo phase with structured revision rounds until you are happy with the final design.' }
    ]
  },
  {
    no: '07',
    slug: 'logo-designing',
    title: 'Logo Designing',
    shortTitle: 'Branding',
    tag: 'BRANDING',
    icon: 'palette',
    desc: 'Distinctive logos and cohesive visual identities that make your brand recognizable across websites, social media, apps and print.',
    detail: 'Strategic logo concepts, wordmarks, monochrome/dark variations, color palettes, typography pairings and ready-to-use brand kits for growing companies.',
    timeline: '3 – 7 days',
    startingPrice: '₹5,000',
    previewLabel: 'ASSET FORMATS',
    previewMetric: 'SVG · PNG',
    deliverables: [
      'Multiple original logo concepts to choose from',
      'Refinements on your selected direction',
      'Dark, light & monochrome logo variations',
      'Color palette & typography guidelines',
      'High-resolution PNG, SVG & PDF source files',
      'Social media avatar & favicon exports'
    ],
    faqs: [
      { q: 'Will I receive vector files for printing?', a: 'Yes. You receive scalable SVG/PDF vector files plus crisp transparent PNGs for web, apps and print.' },
      { q: 'Can you bundle logo design with a new website?', a: 'Yes! Bundle Logo Designing with any Website package for a unified brand launch at a discounted rate.' }
    ]
  }
];

export type ProjectItem = {
  no: string;
  name: string;
  category: string;
  url: string;
  tagline: string;
  palette: [string, string];
  image?: string;
  tags?: string[];
  featured?: boolean;
};

export const projects: ProjectItem[] = [
  {
    no: '01',
    name: 'Su Florals',
    category: 'Events & Decor',
    url: 'https://suflorals.in/',
    image: '/work/suflorals.jpg',
    tagline: 'Visual floral & event showcase with curated collections and instant enquiry journeys.',
    palette: ['#a21caf', '#2e1065'],
    tags: ['Floral gallery', 'WhatsApp booking', 'Mobile friendly'],
    featured: true
  },
  {
    no: '02',
    name: 'Vaibhav Nursery',
    category: 'Nursery & Plants',
    url: 'https://vaibhavnursery.in/',
    image: '/work/vaibhavnursery.jpg',
    tagline: 'Fresh plant nursery showcase highlighting indoor, outdoor & landscaping varieties.',
    palette: ['#15803d', '#052e16'],
    tags: ['Plant catalogue', 'Bulk enquiries', 'Fast mobile'],
    featured: true
  },
  {
    no: '03',
    name: 'Elevate Tutorials',
    category: 'Education',
    url: 'https://elevatetutorials.in/',
    image: '/work/elevatetutorials.jpg',
    tagline: 'Modern coaching & academic website built for student enquiries and course clarity.',
    palette: ['#4f46e5', '#172554'],
    tags: ['Course pages', 'Admission form', 'SEO ready'],
    featured: true
  },
  {
    no: '04',
    name: 'SJ Fashions',
    category: 'E-commerce',
    url: 'https://sjfashions.in/',
    image: '/work/sjfashions.jpg',
    tagline: 'Stylish fashion storefront designed for smooth browsing, discovery and quick orders.',
    palette: ['#9333ea', '#3b0764'],
    tags: ['Online store', 'Product collections', 'Mobile checkout'],
    featured: true
  },
  {
    no: '05',
    name: 'Gowreeshwara Travels',
    category: 'Travel',
    url: 'https://gowreeshwaratravels.com/',
    image: '/work/gowreeshwaratravels.jpg',
    tagline: 'Travel & fleet booking website for outstation cabs, tours and instant call enquiries.',
    palette: ['#0284c7', '#1e1b4b'],
    tags: ['Fleet showcase', 'Instant booking', 'Tap to call'],
    featured: true
  },
  {
    no: '06',
    name: 'Payal Trends',
    category: 'E-commerce',
    url: 'https://payaltrends.com/',
    image: '/work/payaltrends.jpg',
    tagline: 'Contemporary ethnic & apparel online store with rich visuals and fast shopping flow.',
    palette: ['#c026d3', '#3b0764'],
    tags: ['E-commerce', 'Trending catalogue', 'Responsive UI'],
    featured: true
  },
  {
    no: '07',
    name: 'BMK Outstation',
    category: 'Travel',
    url: 'https://bmkoutstation.in/',
    image: '/work/bmkoutstation.jpg',
    tagline: 'Outstation bus, tempo traveller & group trip booking platform from Bengaluru.',
    palette: ['#dc2626', '#1e1b4b'],
    tags: ['Round & one-way', 'Group trips', 'Instant quote']
  },
  {
    no: '08',
    name: 'Abhiram CCTV Service',
    category: 'Security Services',
    url: 'https://abhiramcctvservice.in/',
    image: '/work/abhiramcctv.jpg',
    tagline: 'Professional CCTV installation & security services website focused on local calls & quotes.',
    palette: ['#334155', '#0f172a'],
    tags: ['Service packages', 'Quote requests', 'Local SEO']
  },
  {
    no: '09',
    name: 'Airavataa Solutions',
    category: 'Travel',
    url: 'https://airavataa.com/',
    image: '/work/airavataa.jpg',
    tagline: 'Professional transportation & corporate fleet web presence built for clarity & trust.',
    palette: ['#2563eb', '#1e1b4b'],
    tags: ['Corporate fleet', 'Clean UI', 'Fast load']
  },
  {
    no: '10',
    name: 'Digitech Shop',
    category: 'E-commerce',
    url: 'https://digitechshop.co.in/',
    image: '/work/digitechshop.jpg',
    tagline: 'Full-featured electronics & printer online store with cart, wallet coins & checkout.',
    palette: ['#4f46e5', '#0f172a'],
    tags: ['Online store', 'Cart & checkout', 'Wallet coins']
  },
  {
    no: '11',
    name: 'Property Legal',
    category: 'Legal Services',
    url: 'https://propertylegal.net/',
    image: '/work/propertylegal.jpg',
    tagline: 'Authoritative legal consultation platform for property verification & documentation.',
    palette: ['#b45309', '#29150c'],
    tags: ['Legal portal', 'WhatsApp assist', 'Trust UI']
  },
  {
    no: '12',
    name: 'Bushman Meat',
    category: 'Food & Retail',
    url: 'https://bushmanmeat.com/',
    image: '/work/bushmanmeat.jpg',
    tagline: 'Direct-to-consumer fresh meat online store built around doorstep ordering.',
    palette: ['#b91c1c', '#290d0d'],
    tags: ['D2C store', 'Fresh catalog', 'WhatsApp orders']
  },
  {
    no: '13',
    name: 'Sri Rajamatha Enterprises',
    category: 'Business',
    url: 'https://srirajamathaenterprises.in/',
    image: '/work/srirajamatha.jpg',
    tagline: 'Waste management & workforce solutions site backed by 20+ years of experience.',
    palette: ['#059669', '#0f172a'],
    tags: ['B2B site', 'Service showcase', 'Lead capture']
  },
  {
    no: '14',
    name: 'Automata Research Laboratory',
    category: 'Education',
    url: 'https://automataresearchlaboratory.com/',
    image: '/work/automata.jpg',
    tagline: 'Hands-on AI & machine learning training platform with structured curriculum flows.',
    palette: ['#0284c7', '#0f172a'],
    tags: ['AI training', 'Course flow', 'Dark modern UI']
  },
  {
    no: '15',
    name: 'Magic Moment Decor Studio',
    category: 'Events & Decor',
    url: 'https://magicmomentdecorstudio.in/',
    image: '/work/magicmoment.jpg',
    tagline: 'Portfolio-first balloon & celebration decor site with luminous gallery storytelling.',
    palette: ['#c026d3', '#3b0764'],
    tags: ['Decor gallery', 'Custom plans', 'Mobile friendly']
  },
  {
    no: '16',
    name: 'VRP Used Cars',
    category: 'Automotive',
    url: 'https://vrpusedcars.in/',
    image: '/work/vrpusedcars.jpg',
    tagline: 'Pre-owned car showcase in Bengaluru with buy, sell, exchange & finance flows.',
    palette: ['#ca8a04', '#1c1917'],
    tags: ['Car listings', 'Exchange flow', 'Instant call']
  },
  {
    no: '17',
    name: 'BMK Tours & Travels',
    category: 'Travel',
    url: 'https://bmktravels.in/',
    image: '/work/bmktravels.jpg',
    tagline: 'Fleet, bus and outstation cab booking experience designed for quick calls & tours.',
    palette: ['#2563eb', '#0f172a'],
    tags: ['Bus & fleet', 'Tour packages', 'WhatsApp chat']
  },
  {
    no: '18',
    name: 'Book My Route',
    category: 'Travel',
    url: 'https://www.bookmyroute.in/',
    image: '/work/bookmyroute.jpg',
    tagline: 'All-India outstation travel, tempo traveller & homestay booking platform.',
    palette: ['#0369a1', '#0f172a'],
    tags: ['All-India trips', 'Quotations', 'AI & WhatsApp']
  },
  { no: '19', name: 'Bright Travel Mate', category: 'Travel', url: 'https://brighttravelmate.in/', image: '/work/brighttravelmate.jpg', tagline: 'Responsive travel agency website with tempo traveller quotes & WhatsApp booking.', palette: ['#059669', '#0f172a'], tags: ['Travel portal', 'WhatsApp quote', '5★ Google'] },
  { no: '20', name: 'Vikram Tours & Travels', category: 'Travel', url: 'https://vttravels.in/', image: '/work/vttravels.jpg', tagline: 'Clean mobile-friendly booking portal for local, airport & outstation rides.', palette: ['#2563eb', '#0f172a'], tags: ['Airport & cabs', 'Fleet showcase', 'Fast booking'] },
  { no: '21', name: 'Fresko Choice', category: 'Food & Retail', url: 'https://freskochoice.in/', image: '/work/freskochoice.jpg', tagline: 'Fresh chicken & meat e-commerce storefront designed for quick doorstep delivery.', palette: ['#dc2626', '#2a0a0a'], tags: ['E-commerce', 'Fresh packs', 'Mobile cart'] },
  { no: '22', name: 'Budget Space Interiors', category: 'Interior Design', url: 'https://budgetspaceinteriors.com/', image: '/work/budgetspaceinteriors.jpg', tagline: 'End-to-end home interior studio showcase featuring modular kitchens & wardrobes.', palette: ['#d97706', '#1c140d'], tags: ['Home interiors', 'Project gallery', 'Consultation'] }
];

export const appProjects = [
  { initial: 'S', name: 'SmartGuard', category: 'MOBILE APP', desc: 'Security & attendance tracking companion app built for real-time field operations.' },
  { initial: 'N', name: 'NGTeco Office', category: 'MOBILE APP', desc: 'Workforce & smart office management application with instant sync.' },
  { initial: 'Z', name: 'ZKBio Zlink', category: 'MOBILE APP', desc: 'Cloud-connected biometric & access control management mobile platform.' },
  { initial: 'E', name: 'easyTimePro', category: 'MOBILE APP', desc: 'Enterprise time & attendance tracking application built for teams.' },
  { initial: 'C', name: 'Cirrus Mobile', category: 'MOBILE APP', desc: 'Modern cloud operations mobile app designed for speed on the go.' }
];

export const seoStats = [
  { label: 'Total Clicks', value: '33.9K', delta: '+148%' },
  { label: 'Total Impressions', value: '2.24M', delta: '+210%' },
  { label: 'Avg. Position', value: '11.7', delta: 'Top Page 2→1' },
  { label: 'Avg. CTR', value: '1.5%', delta: '+0.6%' }
];

export const processStack = [
  {
    no: '1',
    phase: 'DISCOVER',
    title: 'Understand',
    desc: 'We take time to learn your business, audience, goals and challenges first. Then we define the exact scope, timeline and right direction before writing a single line of code.',
    gradient: 'linear-gradient(105deg, rgba(88, 28, 135, 0.92), rgba(139, 92, 246, 0.85) 55%, rgba(192, 132, 252, 0.92))',
    accent: '#c084fc'
  },
  {
    no: '2',
    phase: 'STRUCTURE & UI',
    title: 'Design',
    desc: 'You receive a clean, interactive demo before paying the advance. We refine typography, colors, layouts and mobile experience together until every screen feels right.',
    gradient: 'linear-gradient(105deg, rgba(120, 53, 15, 0.92), rgba(180, 83, 9, 0.88) 55%, rgba(245, 158, 11, 0.9))',
    accent: '#fbbf24'
  },
  {
    no: '3',
    phase: 'ENGINEERING',
    title: 'Develop',
    desc: 'We build with modern React, Next.js and scalable APIs—optimizing performance, SEO, security and integrations so your product runs smoothly under real traffic.',
    gradient: 'linear-gradient(105deg, rgba(30, 58, 138, 0.92), rgba(37, 99, 235, 0.88) 55%, rgba(56, 189, 248, 0.9))',
    accent: '#38bdf8'
  },
  {
    no: '4',
    phase: 'DEPLOY & SCALE',
    title: 'Launch',
    desc: 'We test across devices, connect your domain and SSL, launch live, and stay with you for post-launch support, SEO growth and future feature releases.',
    gradient: 'linear-gradient(105deg, rgba(6, 78, 59, 0.92), rgba(5, 150, 105, 0.88) 55%, rgba(110, 231, 183, 0.9))',
    accent: '#34d399'
  }
];

export const roadmapStages = [
  { no: '01', title: 'Understand', desc: 'We map out your business goals, target users, required features and clear delivery timeline.' },
  { no: '02', title: 'Design', desc: 'Interactive UI/UX demo shared first so you approve the look and feel before paying the advance.' },
  { no: '03', title: 'Develop', desc: 'Clean, responsive code built with React, Next.js, mobile tech, APIs and SEO best practices.' },
  { no: '04', title: 'Launch', desc: 'QA testing, domain/SSL setup, live deployment, handover and ongoing support for growth.' }
];

export const pricingPlans = [
  {
    name: 'Basic',
    kind: 'BUSINESS WEBSITE · STARTER',
    price: 15000,
    priceLabel: '₹15,000',
    desc: 'Everything you need to establish a fast, credible online presence for your business.',
    features: [
      'Domain & managed hosting',
      'SSL certificate included',
      '5 custom-designed pages',
      'Social media & WhatsApp integration',
      '5 professional business emails',
      'Mobile responsive layout',
      'SEO-friendly structure'
    ],
    note: 'Additional pages at ₹500 / page'
  },
  {
    name: 'e-Commerce Standard',
    kind: 'ONLINE STORE · MOST POPULAR',
    price: 25000,
    oldLabel: '₹30,000',
    priceLabel: '₹25,000',
    desc: 'A complete online store designed to help your business sell products smoothly 24/7.',
    features: [
      'Domain & managed hosting',
      'SSL certificate included',
      'Up to 15 pages',
      'Up to 100 product listings',
      'Payment gateway integration',
      'Shipping integration',
      'Social media & WhatsApp chat',
      '5 professional business emails',
      'Mobile responsive & SEO ready'
    ],
    note: 'Product uploads & integrations confirmed during scoping',
    popular: true
  },
  {
    name: 'Customized Website',
    kind: 'FULLY CUSTOM · BESPOKE',
    price: 0,
    priceLabel: "Let's Talk",
    desc: 'Tailored web platforms, CRM workflows, portals and custom applications built for scale.',
    features: [
      'Custom React / Next.js architecture',
      'Bespoke UI / UX & animations',
      'Advanced business functionality',
      'Third-party & API integrations',
      'Business automation & CRM',
      'Mobile application integration',
      'Technical SEO & speed optimization',
      'Scalable cloud infrastructure'
    ],
    note: 'Custom quote tailored to your exact scope'
  }
];

export const estimatorAddons = [
  { id: 'logo', label: 'Logo & Brand Identity Kit', price: 5000 },
  { id: 'seo', label: 'Launch SEO & Google Indexing Pack', price: 8000 },
  { id: 'pages', label: '5 Extra Custom Pages', price: 2500 },
  { id: 'crm', label: 'Lead Capture CRM Integration', price: 12000 },
  { id: 'maintenance', label: 'Annual Priority Maintenance', price: 6000 }
];

export const faqs = [
  {
    q: 'What does SpaceTec Solutions do?',
    a: 'SpaceTec Solutions is a full-service digital solutions company in Bengaluru. We design and build websites, e-commerce stores, mobile applications, custom CRM systems, UI/UX designs, logos, managed hosting and data-driven SEO campaigns.'
  },
  {
    q: 'How does the "Demo First" promise work?',
    a: 'Simple—we build and share a working visual demo of your website before asking for the advance payment. Once you love the direction and approve it, we proceed to complete and launch the full project.'
  },
  {
    q: 'How much does a website or mobile app cost?',
    a: 'Business websites start at ₹15,000, complete e-commerce stores start at ₹25,000 (discounted from ₹30,000), custom CRM solutions start from ₹35,000, and mobile applications start from ₹45,000. You can also use our Pricing Estimator for an instant breakdown.'
  },
  {
    q: 'How long does it take to launch a website?',
    a: 'Standard business websites typically launch within 7 to 14 days. E-commerce stores take 2 to 3 weeks, and custom CRM systems or mobile apps generally take 4 to 10 weeks depending on scope.'
  },
  {
    q: 'Who owns the source code, domain and accounts?',
    a: 'You do. Once final payment is complete, you receive full ownership of your domain, hosting accounts, source code and digital assets with zero lock-in.'
  },
  {
    q: 'Do you work with businesses outside Bengaluru?',
    a: 'Yes! While our studio is based in Bengaluru, Karnataka, we work smoothly with clients across India and internationally over WhatsApp, calls and video reviews.'
  }
];

export const founders = [
  {
    initial: 'S',
    name: 'Sanjay',
    role: 'CO-FOUNDER · GROWTH & DIGITAL',
    bio: 'Senior Web Developer, SEO Specialist, Google Ads Strategist & Designer focused on building high-converting websites that rank, attract leads and scale business revenue across Bengaluru and India.',
    skills: ['Web Development', 'SEO & Google Ads', 'UI / UX Design', 'Growth Strategy']
  },
  {
    initial: 'Y',
    name: 'Yeshwanth',
    role: 'CO-FOUNDER · WEB, CRM & MOBILE APPS',
    bio: 'Senior Full-Stack & Mobile App Developer specialising in Android & iOS app development, custom CRM architectures, business automation workflows and high-performance web systems.',
    skills: ['Android & iOS Apps', 'Custom CRM', 'Web Systems', 'Automation']
  }
];

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
