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
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { SERVICE_LIST } from '../data/agencyData';
import { SpotlightCard, SectionBackground } from './MotionPrimitives';

interface ServicesSectionProps {
  onOpenModal: (preselectedService?: string) => void;
}

const SERVICE_ICONS: Record<string, typeof Globe> = {
  'web-dev': Globe,
  'app-dev': Smartphone,
  'video-editing': Video,
  seo: Search,
  'digital-marketing': Megaphone,
  'brand-systems': Palette,
};

const FILTER_TABS = [
  { id: 'all', label: 'All Services' },
  { id: 'build', label: 'Web & Apps' },
  { id: 'video', label: 'Video Editing' },
  { id: 'growth', label: 'SEO & Marketing' },
];

export function ServicesSection({ onOpenModal }: ServicesSectionProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredServices = SERVICE_LIST.filter((s) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'build')
      return s.id === 'web-dev' || s.id === 'app-dev' || s.id === 'brand-systems';
    if (activeFilter === 'video') return s.id === 'video-editing';
    if (activeFilter === 'growth')
      return s.id === 'seo' || s.id === 'digital-marketing';
    return true;
  });

  return (
    <section id="services" className="relative overflow-hidden py-24 md:py-32">
      <SectionBackground src="/backgrounds/bg-3.jpg" opacityClass="opacity-55" />
      <div className="relative z-10 mx-auto max-w-[1200px] px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow-pill mb-4">Our Services</span>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[44px] md:leading-[1.15]">
            End-to-End Digital Services Under One Roof
          </h2>
          <p className="mt-4 text-base text-white/65">
            From clean code and native mobile apps to cinematic video editing,
            technical SEO, and ROI-focused digital marketing.
          </p>

          {/* Interactive Filter Pills */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-full border border-white/10 bg-[#0d0d0f]/85 p-1.5 backdrop-blur-md">
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`relative rounded-full px-4 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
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
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Service Grid */}
        <motion.div
          layout
          className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredServices.map((service, idx) => {
              const Icon = SERVICE_ICONS[service.id] ?? Globe;
              return (
                <motion.div
                  layout
                  key={service.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.25 }}
                >
                  <SpotlightCard className="p-6 h-full group" delay={idx * 0.05}>
                    <div>
                      {/* Visual Thumbnail Header */}
                      <div
                        className={`relative mb-6 flex h-36 items-center justify-center overflow-hidden rounded-2xl border border-white/[0.07] bg-gradient-to-br ${service.gradient} bg-[#060a12]`}
                      >
                        <div
                          className="pointer-events-none absolute inset-0 opacity-25"
                          style={{
                            backgroundImage:
                              'radial-gradient(rgba(96,165,250,0.28) 1px, transparent 1px)',
                            backgroundSize: '18px 18px',
                          }}
                        />
                        <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/40 bg-[#0d0d0f]/90 shadow-[0_0_30px_rgba(0,102,255,0.35)] transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                          <Icon className="h-6 w-6 text-[#60a5fa]" />
                        </div>
                        <span className="absolute top-3 right-3 rounded-full border border-white/10 bg-black/55 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-md">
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

                    {/* Deliverables + Action */}
                    <div className="mt-6 pt-5 border-t border-white/[0.06]">
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {service.deliverables.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-[11px] text-white/70"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <button
                        onClick={() => onOpenModal(service.title)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-[#60a5fa] transition-colors hover:text-white cursor-pointer"
                      >
                        Request {service.title}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </button>
                    </div>
                  </SpotlightCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Bottom Capability Chips */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-3"
        >
          {[
            { Icon: Code, text: 'Custom React & Next.js' },
            { Icon: Smartphone, text: 'iOS & Android Apps' },
            { Icon: Clapperboard, text: '4K Motion & Reels' },
            { Icon: LineChart, text: 'Technical SEO Audits' },
            { Icon: Layers, text: 'Meta & Google Ads' },
            { Icon: Cpu, text: 'Conversion Analytics' },
          ].map(({ Icon, text }) => (
            <motion.span
              key={text}
              whileHover={{ y: -2, borderColor: 'rgba(96,165,250,0.45)' }}
              className="inline-flex items-center gap-2 rounded-full border border-white/[0.08] bg-[#0d0d0f]/85 px-4 py-2 text-xs text-white/70 transition-colors"
            >
              <Icon className="h-3.5 w-3.5 text-[#60a5fa]" />
              {text}
            </motion.span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
