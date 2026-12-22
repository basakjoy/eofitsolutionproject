export interface ServicePageData {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  benefits: string[];
  process: { title: string; description: string }[];
}

export const SERVICE_PAGES: ServicePageData[] = [
  {
    slug: 'web-development',
    title: 'Web Development',
    metaTitle: 'Web Development for Websites and SaaS | EOF IT Solution',
    metaDescription: 'Professional web development services for fast, accessible websites, SaaS platforms and e-commerce stores built for conversions, SEO and reliable growth.',
    h1: 'Web Development Services for Fast, Converting Websites',
    intro: 'EOF IT Solution designs and develops responsive websites and web applications that are fast, accessible and easy to scale. We combine thoughtful UX, clean engineering and measurable conversion goals.',
    image: '/services/web-development.jpg',
    imageAlt: 'Developer workspace showing a responsive web application',
    benefits: ['Responsive, accessible interfaces', 'SEO-ready site architecture', 'Custom React and Next.js builds', 'Reliable APIs and integrations'],
    process: [
      { title: 'Discovery', description: 'We define your audience, priorities and measurable success criteria.' },
      { title: 'Design and Build', description: 'We create the interface and develop a maintainable, performance-focused implementation.' },
      { title: 'Launch and Improve', description: 'We test, deploy and refine the experience using real user and performance data.' },
    ],
  },
  {
    slug: 'app-development',
    title: 'App Development',
    metaTitle: 'Mobile App Development for iOS and Android | EOF IT',
    metaDescription: 'Cross-platform mobile app development for iOS and Android with polished UX, scalable backends, offline features and reliable app store launch support.',
    h1: 'Mobile App Development for iOS and Android',
    intro: 'We build native-feel mobile applications for startups and established businesses, from the first product blueprint through development, testing and app store delivery.',
    image: '/services/app-development.jpg',
    imageAlt: 'Person using a mobile application on a smartphone',
    benefits: ['React Native and Flutter apps', 'Scalable cloud backends', 'Offline-first experiences', 'Testing and store launch support'],
    process: [
      { title: 'Product Planning', description: 'We turn the product idea into a validated scope and technical plan.' },
      { title: 'App Engineering', description: 'We develop the interface, integrations and backend in aligned, testable releases.' },
      { title: 'Release', description: 'We test devices and flows, prepare store listings and support a confident launch.' },
    ],
  },
  {
    slug: 'video-editing',
    title: 'Video Editing',
    metaTitle: 'Professional Video Editing for Brands | EOF IT Solution',
    metaDescription: 'Professional video editing for Reels, YouTube, product demos and brand campaigns, with high-retention pacing, motion graphics, sound and color.',
    h1: 'Video Editing Services That Stop the Scroll',
    intro: 'EOF IT Solution edits raw footage into clear, engaging stories for social, YouTube and advertising. Every cut, graphic and sound choice supports attention and brand recall.',
    image: '/services/video-editing.jpg',
    imageAlt: 'Professional video editing timeline on a studio monitor',
    benefits: ['Short-form social edits', '4K color and sound polish', 'Motion graphics and captions', 'Product and launch videos'],
    process: [
      { title: 'Brief and Assets', description: 'We establish the goal, audience, format and source materials.' },
      { title: 'Edit and Refine', description: 'We build the story, pacing, graphics and sound, then revise with focused feedback.' },
      { title: 'Delivery', description: 'We export platform-ready masters and variations for the full campaign.' },
    ],
  },
  {
    slug: 'technical-seo',
    title: 'Technical SEO',
    metaTitle: 'Technical SEO Services for Search Growth | EOF IT Solution',
    metaDescription: 'Technical SEO services covering site audits, crawlability, site architecture, Core Web Vitals, structured data and search-ready content foundations.',
    h1: 'Technical SEO Services for Sustainable Organic Growth',
    intro: 'We improve the technical and content foundations that help search engines understand, crawl and rank your website. Recommendations are prioritized around real search opportunities.',
    image: '/services/seo.jpg',
    imageAlt: 'SEO analytics dashboard with organic search data',
    benefits: ['Technical site audits', 'Crawl and index diagnostics', 'Schema and structured data', 'Core Web Vitals improvements'],
    process: [
      { title: 'Technical Audit', description: 'We inspect crawling, indexing, rendering, content and performance issues.' },
      { title: 'Prioritized Fixes', description: 'We resolve high-impact issues and plan a search-aligned site structure.' },
      { title: 'Measurement', description: 'We track rankings, organic visibility and conversion performance over time.' },
    ],
  },
  {
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    metaTitle: 'Digital Marketing and Paid Ads Services | EOF IT Solution',
    metaDescription: 'Performance digital marketing for Meta, Google and YouTube, combining campaign strategy, creative testing, conversion funnels and transparent reporting.',
    h1: 'Digital Marketing Services Built Around Measurable ROI',
    intro: 'EOF IT Solution plans and manages performance campaigns across paid and lifecycle channels. We connect advertising, landing pages and analytics so every campaign has a clear next step.',
    image: '/services/digital-marketing.jpg',
    imageAlt: 'Marketing team reviewing a digital campaign plan',
    benefits: ['Meta and Google Ads', 'Landing page CRO', 'Creative testing', 'ROAS and conversion reporting'],
    process: [
      { title: 'Strategy', description: 'We align audience, offer, funnel and commercial targets before launch.' },
      { title: 'Campaign Execution', description: 'We build, launch and test campaigns and conversion assets.' },
      { title: 'Optimize', description: 'We use performance data to improve targeting, creative and landing pages.' },
    ],
  },
  {
    slug: 'ui-ux-design',
    title: 'UI/UX Design',
    metaTitle: 'UI/UX Design for Web and Mobile Products | EOF IT Solution',
    metaDescription: 'UI/UX design services for websites and apps, including product discovery, wireframes, prototypes, interface design and reusable design systems.',
    h1: 'UI/UX Design for Clear, Usable Digital Products',
    intro: 'We turn complex workflows into clear, consistent digital experiences. Our process combines user needs, business goals and scalable visual systems for products that feel simple to use.',
    image: '/services/brand-systems.jpg',
    imageAlt: 'Designer creating a digital interface and design system',
    benefits: ['User research and flows', 'Wireframes and prototypes', 'Interface and visual design', 'Reusable component systems'],
    process: [
      { title: 'Understand', description: 'We map user needs, key tasks, constraints and product opportunities.' },
      { title: 'Prototype', description: 'We explore flows and interfaces quickly enough to validate decisions.' },
      { title: 'Systemize', description: 'We deliver polished screens and reusable components for consistent implementation.' },
    ],
  },
];

export const getServicePage = (pathname: string) =>
  SERVICE_PAGES.find((service) => pathname === `/services/${service.slug}/` || pathname === `/services/${service.slug}`);
