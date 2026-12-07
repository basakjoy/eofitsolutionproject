import { Compass, Hammer, Rocket, Star, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { SpotlightCard, SectionBackground } from './MotionPrimitives';

interface ProcessAndIntegrationsProps {
  onOpenModal: (preselectedService?: string) => void;
}

const STACK_ITEMS = [
  { label: 'React & Next.js', image: '/stack/react-nextjs.jpg' },
  { label: 'TypeScript', image: '/stack/typescript.jpg' },
  { label: 'React Native', image: '/stack/react-native.jpg' },
  { label: 'Flutter', image: '/stack/flutter.jpg' },
  { label: 'Node.js', image: '/stack/nodejs.jpg' },
  { label: 'Premiere Pro', image: '/stack/premiere-pro.jpg' },
  { label: 'After Effects', image: '/stack/after-effects.jpg' },
  { label: 'DaVinci Resolve', image: '/stack/davinci-resolve.jpg' },
  { label: 'Google Analytics 4', image: '/stack/google-analytics.jpg' },
  { label: 'Semrush & Ahrefs', image: '/stack/seo-tools.jpg' },
  { label: 'Meta Ads Manager', image: '/stack/meta-ads.jpg' },
  { label: 'Google Ads', image: '/stack/google-ads.jpg' },
];

const PROCESS_STEPS = [
  {
    step: '01',
    Icon: Compass,
    title: 'Discover & Strategize',
    description:
      'We audit your product, competitors, search landscape, and creative hooks to map a clear 90-day execution blueprint.',
  },
  {
    step: '02',
    Icon: Hammer,
    title: 'Build, Edit & Launch',
    description:
      'Our engineers, mobile devs, and video editors ship weekly milestones—clean code, 4K edits, and conversion-ready landing pages.',
  },
  {
    step: '03',
    Icon: Rocket,
    title: 'Scale & Optimize',
    description:
      'We compound results with technical SEO, A/B testing, and data-backed paid campaigns tuned for maximum ROAS.',
  },
];

const CLIENT_PORTRAITS = [
  '/clients/client-1.jpg',
  '/clients/client-2.jpg',
  '/clients/client-3.jpg',
  '/clients/client-4.jpg',
];

export function ProcessAndIntegrations({
  onOpenModal,
}: ProcessAndIntegrationsProps) {
  return (
    <>
      {/* Tech Stack & Platforms Marquee */}
      <section className="relative overflow-hidden py-20 border-y border-white/[0.06] bg-[#060a12]">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-[1200px] px-6 text-center mb-10"
        >
          <span className="eyebrow-pill mb-4">Modern Stack</span>
          <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
            Powered by Industry-Leading Tools &amp; Platforms
          </h2>
        </motion.div>

        <div className="relative overflow-hidden">
          <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent" />

          <div className="animate-marquee gap-4 py-2">
            {[...STACK_ITEMS, ...STACK_ITEMS].map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="relative flex h-24 w-48 shrink-0 items-end overflow-hidden rounded-2xl border border-white/70 shadow-md shadow-slate-900/10"
              >
                <img
                  src={item.image}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-white/90 via-white/20 to-transparent"
                />
                <span className="relative z-10 mb-2 ml-2 rounded-full border border-white/80 bg-white/80 px-3 py-1 text-xs font-medium text-slate-900 backdrop-blur-md">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Step Process */}
      <section id="process" className="relative overflow-hidden py-24 md:py-32">
        <SectionBackground src="/backgrounds/bg-2.jpg" opacityClass="opacity-50" />
        <div className="relative z-10 mx-auto max-w-[1200px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow-pill mb-4">Our Process</span>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[44px] md:leading-[1.15]">
              From Concept to Compounding Growth
            </h2>
            <p className="mt-4 text-base text-white/65">
              A transparent, sprint-based workflow designed to eliminate bottlenecks
              and get your brand to market faster.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map(({ step, Icon, title, description }, idx) => (
              <SpotlightCard key={step} className="p-7" delay={idx * 0.08}>
                <div className="flex items-center justify-between mb-6">
                  <motion.div
                    whileHover={{ rotate: 8, scale: 1.08 }}
                    className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-400/35 bg-blue-500/15"
                  >
                    <Icon className="h-5 w-5 text-[#60a5fa]" />
                  </motion.div>
                  <span className="text-xs font-semibold tracking-widest text-white/35">
                    STEP {step}
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/60">
                  {description}
                </p>
              </SpotlightCard>
            ))}
          </div>

          {/* Launch Banner */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="mt-14 rounded-[24px] border border-blue-500/35 bg-[#0d0d0f]/95 p-8 sm:p-10 shadow-[0_0_60px_rgba(0,102,255,0.2)] flex flex-col md:flex-row items-center justify-between gap-8"
          >
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="flex -space-x-3">
              {CLIENT_PORTRAITS.map((src, idx) => (
                  <motion.div
                  key={src}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.07 }}
                  className="h-11 w-11 overflow-hidden rounded-full border-2 border-white bg-white shadow-sm"
                  >
                  <img
                    src={src}
                    alt="Illustrative client portrait"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  </motion.div>
                ))}
              </div>
              <div>
                <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-400 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-amber-400" />
                  ))}
                  <span className="ml-1.5 text-xs font-medium text-white/75">
                    4.9/5 across 40+ client launches
                  </span>
                </div>
                <h3 className="text-xl font-semibold text-white">
                  Ready to launch your next web, app, or growth sprint?
                </h3>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.04, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenModal()}
              className="btn-primary shrink-0 inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium cursor-pointer"
            >
              Get a Free Proposal
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
