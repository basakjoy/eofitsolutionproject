import { useState } from 'react';
import {
  Globe,
  Smartphone,
  Video,
  Search,
  Megaphone,
  Palette,
  ArrowUpRight,
  Code,
  Clapperboard,
  LineChart,
  Layers,
  Cpu,
  type LucideIcon,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { SERVICE_LIST } from '../data/agencyData';
import { SpotlightCard, SectionBackground } from './MotionPrimitives';

interface ServicesSectionProps {
  onOpenModal: (preselectedService?: string) => void;
}

type Service = (typeof SERVICE_LIST)[number];

const EASE = [0.22, 1, 0.36, 1] as const;

const SERVICE_ICONS: Record<string, LucideIcon> = {
  'web-dev': Globe,
  'app-dev': Smartphone,
  'video-editing': Video,
  seo: Search,
  'digital-marketing': Megaphone,
  'brand-systems': Palette,
};

/** Which service ids each tab shows. `null` = everything. */
const FILTER_TABS: { id: string; label: string; ids: string[] | null }[] = [
  { id: 'all', label: 'All Services', ids: null },
  { id: 'build', label: 'Web & Apps', ids: ['web-dev', 'app-dev', 'brand-systems'] },
  { id: 'video', label: 'Video Editing', ids: ['video-editing'] },
  { id: 'growth', label: 'SEO & Marketing', ids: ['seo', 'digital-marketing'] },
];

const CAPABILITIES: { Icon: LucideIcon; text: string }[] = [
  { Icon: Code, text: 'Custom React & Next.js' },
  { Icon: Smartphone, text: 'iOS & Android Apps' },
  { Icon: Clapperboard, text: '4K Motion & Reels' },
  { Icon: LineChart, text: 'Technical SEO Audits' },
  { Icon: Layers, text: 'Meta & Google Ads' },
  { Icon: Cpu, text: 'Conversion Analytics' },
];

/* ---------- Motion variants ---------- */

const headingContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 32, scale: 0.96 },
  show: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.55, ease: EASE, delay: Math.min(i, 5) * 0.08 },
  }),
  exit: { opacity: 0, scale: 0.94, transition: { duration: 0.2 } },
};

const tagContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.25 } },
};

const tagVariants: Variants = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.35, ease: EASE } },
};

export function ServicesSection({ onOpenModal }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const reduce = useReducedMotion();

  const countFor = (ids: string[] | null) =>
    ids ? SERVICE_LIST.filter((s) => ids.includes(s.id)).length : SERVICE_LIST.length;

  const activeIds = FILTER_TABS.find((t) => t.id === activeFilter)?.ids ?? null;
  const filteredServices: Service[] = activeIds
    ? SERVICE_LIST.filter((s) => activeIds.includes(s.id))
    : SERVICE_LIST;

  return (
    <section id="services" className="relative overflow-hidden py-24 md:py-32">
      <SectionBackground src="/backgrounds/bg-3.jpg" opacityClass="opacity-55" />

      {/* Slow ambient glow behind the grid */}
      {!reduce && (
        <motion.div
          aria-hidden
          className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#0066ff]/10 blur-[120px]"
          animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
        />
      )}

      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        {/* Heading */}
        <motion.div
          variants={headingContainer}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.25 }}
          className="mx-auto max-w-2xl text-center"
        >
          <motion.span variants={fadeUp} className="eyebrow-pill mb-4">
            Our Services
          </motion.span>
          <motion.h2
            variants={fadeUp}
            className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[44px] md:leading-[1.15]"
          >
            End-to-End Digital Services Under One Roof
          </motion.h2>
          <motion.p variants={fadeUp} className="mt-4 text-base text-white/65">
            From clean code and native mobile apps to cinematic video editing,
            technical SEO, and ROI-focused digital marketing.
          </motion.p>

          {/* Filter tabs */}
          <motion.div
            variants={fadeUp}
            role="tablist"
            aria-label="Filter services"
            className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-white/10 bg-[#0d0d0f]/85 p-1.5 backdrop-blur-md"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative cursor-pointer rounded-full px-4 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa] ${
                    isActive ? 'text-white' : 'text-white/60 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="service-filter-pill"
                      transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                      className="absolute inset-0 rounded-full bg-[#0066ff] shadow-[0_0_18px_rgba(0,102,255,0.45)]"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    {tab.label}
                    <span
                      className={`rounded-full px-1.5 text-[10px] leading-[16px] ${
                        isActive ? 'bg-white/20 text-white' : 'bg-white/[0.07] text-white/50'
                      }`}
                    >
                      {countFor(tab.ids)}
                    </span>
                  </span>
                </button>
              );
            })}
          </motion.div>
        </motion.div>

        {/* Service grid */}
        <motion.div
          layout
          role="tabpanel"
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] ?? Globe;
              return (
                <motion.div
                  layout
                  key={service.id}
                  custom={idx}
                  variants={cardVariants}
                  initial="hidden"
                  whileInView="show"
                  exit="exit"
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ layout: { type: 'spring', stiffness: 260, damping: 30 } }}
                  whileHover={reduce ? undefined : { y: -6 }}
                  className="h-full"
                >
                  <SpotlightCard className="group h-full p-6" delay={0}>
                    <div>
                      {/* Visual thumbnail header */}
                      <div
                        className={`relative mb-6 flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br ${service.gradient} bg-[#060a12]`}
                      >
                        {/* Drifting dot grid */}
                        <motion.div
                          aria-hidden
                          className="pointer-events-none absolute inset-0 opacity-25"
                          style={{
                            backgroundImage:
                              'radial-gradient(rgba(96,165,250,0.28) 1px, transparent 1px)',
                            backgroundSize: '18px 18px',
                          }}
                          animate={reduce ? undefined : { backgroundPosition: ['0px 0px', '18px 18px'] }}
                          transition={{ duration: 6, ease: 'linear', repeat: Infinity }}
                        />

                        {/* Pulse rings behind icon */}
                        {!reduce &&
                          [0, 1].map((n) => (
                            <motion.span
                              key={n}
                              aria-hidden
                              className="absolute h-14 w-14 rounded-2xl border border-blue-400/30"
                              animate={{ scale: [1, 2.1], opacity: [0.45, 0] }}
                              transition={{
                                duration: 2.8,
                                ease: 'easeOut',
                                repeat: Infinity,
                                delay: n * 1.4 + idx * 0.2,
                              }}
                            />
                          ))}

                        {/* Floating icon tile */}
                        <motion.div
                          animate={reduce ? undefined : { y: [0, -5, 0] }}
                          transition={{
                            duration: 4 + (idx % 3) * 0.6,
                            ease: 'easeInOut',
                            repeat: Infinity,
                          }}
                        >
                          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/40 bg-[#0d0d0f]/90 shadow-[0_0_30px_rgba(0,102,255,0.35)] transition-transform duration-300 group-hover:rotate-3 group-hover:scale-110">
                            <Icon className="h-6 w-6 text-[#60a5fa]" />
                          </div>
                        </motion.div>

                        <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-[#0d0d0f]/80 px-2.5 py-1 text-[11px] font-medium text-white/80 backdrop-blur-md">
                          {service.metric}
                        </span>
                      </div>

                      {/* Copy */}
                      <div className="text-[11px] font-medium uppercase tracking-wider text-[#60a5fa]">
                        {service.category}
                      </div>
                      <h3 className="mt-1.5 text-xl font-semibold text-white">
                        {service.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-white/60">
                        {service.description}
                      </p>
                    </div>

                    {/* Deliverables + action */}
                    <div className="mt-6 border-t border-white/[0.06] pt-5">
                      <motion.div
                        variants={tagContainer}
                        initial="hidden"
                        whileInView="show"
                        viewport={{ once: true }}
                        className="mb-4 flex flex-wrap gap-1.5"
                      >
                        {service.deliverables.map((tag) => (
                          <motion.span
                            key={tag}
                            variants={tagVariants}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/70 transition-colors group-hover:border-blue-400/25"
                          >
                            {tag}
                          </motion.span>
                        ))}
                      </motion.div>

                      <button
                        onClick={() => onOpenModal(service.title)}
                        className="group/btn relative inline-flex cursor-pointer items-center gap-1.5 pb-0.5 text-xs font-medium text-[#60a5fa] transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#60a5fa]"
                      >
                        Request {service.title}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
                        <span className="absolute bottom-0 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-300 group-hover/btn:scale-x-100" />
                      </button>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Result count */}
        <div className="mt-6 h-5 text-center text-xs text-white/40" aria-live="polite">
          <AnimatePresence mode="wait">
            <motion.span
              key={activeFilter}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="inline-block"
            >
              Showing {filteredServices.length} of {SERVICE_LIST.length} services
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Capability chips: marquee, or static wrap for reduced motion */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mt-8"
        >
          {reduce ? (
            <div className="flex flex-wrap items-center justify-center gap-3">
              {CAPABILITIES.map(({ Icon, text }) => (
                <CapabilityChip key={text} Icon={Icon} text={text} />
              ))}
            </div>
          ) : (
            <div
              className="overflow-hidden"
              style={{
                maskImage:
                  'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
                WebkitMaskImage:
                  'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
              }}
            >
              <motion.div
                className="flex w-max"
                animate={{ x: ['0%', '-50%'] }}
                transition={{ duration: 30, ease: 'linear', repeat: Infinity }}
              >
                {[...CAPABILITIES, ...CAPABILITIES].map(({ Icon, text }, i) => (
                  <div key={`${text}-${i}`} className="mr-3" aria-hidden={i >= CAPABILITIES.length}>
                    <CapabilityChip Icon={Icon} text={text} />
                  </div>
                ))}
              </motion.div>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  );
}

function CapabilityChip({ Icon, text }: { Icon: LucideIcon; text: string }) {
  return (
    <motion.span
      whileHover={{ y: -2, borderColor: 'rgba(96,165,250,0.45)' }}
      className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-white/[0.08] bg-[#0d0d0f]/85 px-4 py-2 text-xs text-white/70"
    >
      <Icon className="h-3.5 w-3.5 text-[#60a5fa]" />
      {text}
    </motion.span>
  );
}