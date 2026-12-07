export interface ServiceItem {
  id: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  metric: string;
  gradient: string;
  image: string;
  imageAlt: string;
}

export interface PortfolioItem {
  id: string;
  tabLabel: string;
  category: string;
  title: string;
  client: string;
  summary: string;
  stats: { label: string; value: string }[];
  tags: string[];
  accentColor: string;
}

export interface TestimonialItem {
  name: string;
  role: string;
  company: string;
  quote: string;
  service: string;
  initials: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SERVICE_LIST: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    category: 'Engineering',
    description:
      'Fast, conversion-engineered websites, SaaS dashboards, and e-commerce platforms built with modern frameworks.',
    deliverables: ['React / Next.js', 'Custom APIs', '99+ Lighthouse'],
    metric: 'Sub-1s Load',
    gradient: 'from-blue-100/70 via-sky-50/60 to-transparent',
    image: '/services/web-development.jpg',
    imageAlt: 'Laptop displaying a web development workspace',
  },
  {
    id: 'app-dev',
    title: 'App Development',
    category: 'Mobile & Cross-Platform',
    description:
      'Native-feel iOS and Android applications engineered for smooth 60fps UX, offline sync, and scalable backends.',
    deliverables: ['iOS & Android', 'React Native / Flutter', 'App Store Launch'],
    metric: '4.9★ UX Standard',
    gradient: 'from-sky-100/70 via-blue-50/60 to-transparent',
    image: '/services/app-development.jpg',
    imageAlt: 'Person using a smartphone app',
  },
  {
    id: 'video-editing',
    title: 'Video Editing',
    category: 'Post-Production',
    description:
      'High-retention Reels, YouTube edits, SaaS product demos, and motion graphics crafted to stop the scroll.',
    deliverables: ['4K Color & Sound', 'Motion Graphics', 'Short-Form Hooks'],
    metric: '3.2x Avg. Watch Time',
    gradient: 'from-cyan-100/70 via-blue-50/60 to-transparent',
    image: '/services/video-editing.jpg',
    imageAlt: 'Video editing timeline on a monitor',
  },
  {
    id: 'seo',
    title: 'Technical & Growth SEO',
    category: 'Organic Search',
    description:
      'Full-stack search optimization: site architecture, schema, high-intent content clusters, and authority link building.',
    deliverables: ['Technical Audits', 'Keyword Clusters', 'Core Web Vitals'],
    metric: '+240% Organic Traffic',
    gradient: 'from-indigo-100/70 via-blue-50/60 to-transparent',
    image: '/services/seo.jpg',
    imageAlt: 'Website analytics dashboard on a laptop',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Paid & Performance',
    description:
      'Data-backed Meta, Google, and YouTube ad campaigns paired with high-converting funnels and lifecycle automation.',
    deliverables: ['Meta & Google Ads', 'Funnel CRO', 'ROAS Tracking'],
    metric: '4.6x Avg. ROAS',
    gradient: 'from-blue-100/70 via-indigo-50/60 to-transparent',
    image: '/services/digital-marketing.jpg',
    imageAlt: 'Team planning a marketing campaign',
  },
  {
    id: 'brand-systems',
    title: 'UI/UX & Brand Systems',
    category: 'Product Design',
    description:
      'Cohesive design systems, interactive prototypes, and visual identities that make every touchpoint feel unmistakable.',
    deliverables: ['Figma Systems', 'Interactive Prototypes', 'Brand Guidelines'],
    metric: '2x Faster Handoff',
    gradient: 'from-sky-100/70 via-slate-50/60 to-transparent',
    image: '/services/brand-systems.jpg',
    imageAlt: 'Designer working on a digital interface',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'fintech-web',
    tabLabel: 'NovaPay Web Platform',
    category: 'Web Development',
    title: 'High-Converting SaaS Marketing Site & Client Portal',
    client: 'NovaPay Financial',
    summary:
      'Rebuilt their legacy marketing site and onboarding portal in Next.js with edge caching, interactive pricing, and sub-second page transitions.',
    stats: [
      { label: 'Conversion Lift', value: '+64%' },
      { label: 'Lighthouse Score', value: '99/100' },
      { label: 'Launch Timeline', value: '5 Weeks' },
    ],
    tags: ['React', 'TypeScript', 'Edge API', 'Motion UI'],
    accentColor: 'from-blue-50/85 via-sky-50/65 to-white/55',
  },
  {
    id: 'pulse-app',
    tabLabel: 'PulseFit Mobile App',
    category: 'App Development',
    title: 'Cross-Platform Coaching & Habit Tracking App',
    client: 'PulseFit Studio',
    summary:
      'Designed and shipped iOS and Android apps featuring real-time workout streaming, wearable sync, and in-app subscription billing.',
    stats: [
      { label: 'Active Users', value: '85K+' },
      { label: 'App Rating', value: '4.9 ★' },
      { label: 'Crash-Free', value: '99.94%' },
    ],
    tags: ['React Native', 'iOS & Android', 'Realtime Sync', 'Stripe'],
    accentColor: 'from-sky-50/85 via-blue-50/65 to-white/55',
  },
  {
    id: 'launch-video',
    tabLabel: 'Kinetix Launch Film',
    category: 'Video Editing',
    title: 'Product Launch Film & 30-Asset Social Ad Suite',
    client: 'Kinetix Hardware',
    summary:
      'Delivered a 90-second 4K hero launch film with 3D UI callouts plus 30 vertical hook variations optimized for Meta and TikTok.',
    stats: [
      { label: 'Total Views', value: '2.4M' },
      { label: 'Thumb-Stop Rate', value: '44%' },
      { label: 'Turnaround', value: '10 Days' },
    ],
    tags: ['4K Grade', 'After Effects', 'Sound Design', 'Ad Hooks'],
    accentColor: 'from-cyan-50/85 via-blue-50/65 to-white/55',
  },
  {
    id: 'apex-seo-ads',
    tabLabel: 'ApexCloud Growth Engine',
    category: 'SEO & Digital Marketing',
    title: 'Technical SEO Overhaul + Full-Funnel Paid Acquisition',
    client: 'ApexCloud B2B',
    summary:
      'Unified programmatic SEO landing pages with targeted Google Search & LinkedIn retargeting to slash customer acquisition costs.',
    stats: [
      { label: 'Organic Traffic', value: '+310%' },
      { label: 'Blended ROAS', value: '5.2x' },
      { label: 'CAC Reduction', value: '-38%' },
    ],
    tags: ['Technical SEO', 'Google Ads', 'Meta Ads', 'CRO'],
    accentColor: 'from-blue-50/85 via-indigo-50/65 to-white/55',
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Marcus Vance',
    role: 'Founder & CEO',
    company: 'NovaPay',
    quote:
      'eofitsolution rebuilt our entire web platform and technical SEO foundation in five weeks. Organic demos doubled within the first quarter.',
    service: 'Web Dev & SEO',
    initials: 'MV',
  },
  {
    name: 'Elena Rostova',
    role: 'Head of Growth',
    company: 'Kinetix Labs',
    quote:
      'Their video editing team understands paid social hooks better than any agency we have worked with. Our CPA dropped 34% on week one.',
    service: 'Video Editing & Ads',
    initials: 'ER',
  },
  {
    name: 'David Chen',
    role: 'Product Director',
    company: 'PulseFit',
    quote:
      'Shipping both iOS and Android with one cohesive team saved us months. The app feels snappy, polished, and users love the interface.',
    service: 'App Development',
    initials: 'DC',
  },
  {
    name: 'Sarah Jenkins',
    role: 'CMO',
    company: 'ApexCloud',
    quote:
      'Finally an agency where engineering, creative, and performance marketing actually talk to each other. Every sprint ships measurable ROI.',
    service: 'Digital Marketing',
    initials: 'SJ',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What services does eofitsolution offer under one roof?',
    answer:
      'We provide end-to-end digital execution across five core pillars: custom Web Development, iOS & Android App Development, high-retention Video Editing, Technical & Content SEO, and performance Digital Marketing.',
  },
  {
    question: 'Can we hire eofitsolution for a single service or a combined growth retainer?',
    answer:
      'Both. You can engage us for a focused sprint—such as a website launch, mobile app MVP, or video editing package—or combine engineering, SEO, and paid media into a unified monthly growth partnership.',
  },
  {
    question: 'How fast do you deliver websites, apps, and video edits?',
    answer:
      'Video editing turnarounds are 48–72 hours. High-converting marketing websites typically launch in 3–5 weeks, and cross-platform mobile app MVPs ship in 6–10 weeks with weekly live demos.',
  },
  {
    question: 'How do you measure SEO and Digital Marketing success?',
    answer:
      'Every campaign is wired to real revenue metrics—qualified pipeline, ROAS, CAC, organic non-branded rankings, and conversion rate—tracked in a live shared dashboard.',
  },
  {
    question: 'Do we own 100% of the source code, designs, and video project files?',
    answer:
      'Yes. Upon completion, you receive full ownership of all repositories, Figma design systems, ad accounts, and raw/final video exports with zero lock-in.',
  },
];

export const COMPARISON_EOF = [
  'Dedicated full-stack, mobile, video & growth squad',
  'Weekly shippable milestones with live staging links',
  'Conversion-first design paired with clean, fast code',
  '48–72h turnaround on high-retention video creatives',
  'Transparent ROAS, CAC & SEO ranking dashboards',
  '100% ownership of code, assets & ad accounts',
];

export const COMPARISON_TRADITIONAL = [
  'Siloed freelancers who never align on strategy',
  'Months of radio silence before seeing a prototype',
  'Bloated templates that fail Core Web Vitals',
  'Generic edits with low thumb-stop & retention',
  'Vanity metrics like impressions with no revenue link',
  'Opaque retainers and vendor lock-in',
];
