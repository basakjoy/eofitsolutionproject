import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_ITEMS } from '../data/agencyData';

interface PortfolioSectionProps {
  onOpenModal: (preselectedService?: string) => void;
}

export function PortfolioSection({ onOpenModal }: PortfolioSectionProps) {
  const [activeId, setActiveId] = useState(PORTFOLIO_ITEMS[0].id);
  const activeItem =
    PORTFOLIO_ITEMS.find((item) => item.id === activeId) ?? PORTFOLIO_ITEMS[0];

  return (
    <section id="work" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-[1200px] px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow-pill mb-4">Selected Work</span>
          <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[44px] md:leading-[1.15]">
            Crafted for Speed, Retention &amp; Revenue
          </h2>
          <p className="mt-4 text-base text-white/65">
            Explore how we combine web engineering, mobile apps, video storytelling,
            and performance marketing into measurable outcomes.
          </p>
        </motion.div>

        {/* Interactive Split Showcase */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12 items-stretch">
          {/* Left Vertical Tabs */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {PORTFOLIO_ITEMS.map((item, idx) => {
              const isActive = item.id === activeItem.id;
              return (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  whileHover={{ x: 4 }}
                  onClick={() => setActiveId(item.id)}
                  className={`relative w-full text-left rounded-2xl border p-5 backdrop-blur-xl shadow-lg shadow-slate-900/5 transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'border-blue-500/50 bg-blue-50/75'
                      : 'border-slate-200 bg-white/65 hover:border-slate-300 hover:bg-slate-50/80'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="active-portfolio-tab"
                      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                      className="pointer-events-none absolute inset-0 rounded-2xl border border-blue-400/55 shadow-[0_0_36px_rgba(0,102,255,0.2)]"
                    />
                  )}
                  <div className="relative z-10 flex items-center justify-between">
                    <span className="text-[11px] font-medium uppercase tracking-wider text-[#60a5fa]">
                      {item.category}
                    </span>
                    <ArrowUpRight
                      className={`h-4 w-4 transition-transform ${
                        isActive
                          ? 'text-white translate-x-0.5 -translate-y-0.5'
                          : 'text-white/30'
                      }`}
                    />
                  </div>
                  <div className="relative z-10 mt-1.5 text-lg font-semibold text-white">
                    {item.tabLabel}
                  </div>
                  <div className="relative z-10 mt-1 text-xs text-white/50">
                    {item.client}
                  </div>
                </motion.button>
              );
            })}
          </div>

          {/* Right Preview Frame */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, y: 14, scale: 0.985 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.985 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className={`relative h-full overflow-hidden rounded-[24px] border border-white/60 bg-gradient-to-br ${activeItem.accentColor} p-7 sm:p-9 backdrop-blur-xl shadow-xl shadow-slate-900/5 flex flex-col justify-between`}
              >
                <div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-blue-600/25 blur-3xl" />

                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="eyebrow-pill">{activeItem.category}</span>
                    <span className="text-xs text-white/60">
                      Client:{' '}
                      <strong className="text-white">{activeItem.client}</strong>
                    </span>
                  </div>

                  <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {activeItem.title}
                  </h3>
                  <p className="mt-4 text-sm sm:text-base leading-relaxed text-white/70">
                    {activeItem.summary}
                  </p>

                  {/* Metrics Row */}
                  <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4">
                    {activeItem.stats.map((stat, idx) => (
                      <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: 0.08 + idx * 0.06 }}
                        whileHover={{ y: -2 }}
                        className="rounded-2xl border border-white/10 bg-black/40 p-4 backdrop-blur-md"
                      >
                        <div className="text-xl sm:text-2xl font-semibold text-white">
                          {stat.value}
                        </div>
                        <div className="mt-1 text-[11px] text-white/55">
                          {stat.label}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Tags + CTA */}
                <div className="mt-8 pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {activeItem.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-white/80"
                      >
                        <CheckCircle2 className="h-3 w-3 text-[#60a5fa]" />
                        {tag}
                      </span>
                    ))}
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => onOpenModal(activeItem.category)}
                    className="btn-primary inline-flex items-center gap-1.5 px-5 py-2.5 text-xs font-medium cursor-pointer"
                  >
                    Build Similar Project
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </motion.button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
