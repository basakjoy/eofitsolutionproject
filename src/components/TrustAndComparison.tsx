import { useState } from 'react';
import { Check, Minus, Star, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  COMPARISON_EOF,
  COMPARISON_TRADITIONAL,
  TESTIMONIALS,
  FAQ_ITEMS,
} from '../data/agencyData';
import { SpotlightCard } from './MotionPrimitives';

export function TrustAndComparison() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <>
      {/* Comparison Section */}
      <section className="relative py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow-pill mb-4">The Difference</span>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[44px] md:leading-[1.15]">
              Why Brands Switch to EOF IT Solution
            </h2>
            <p className="mt-4 text-base text-white/65">
              Compare working with an integrated engineering &amp; growth studio
              versus fragmented traditional agencies.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {/* EOF IT Solution Column */}
            <SpotlightCard featured className="p-7 sm:p-9" delay={0}>
              <div>
                <div className="flex items-center justify-between mb-6 pb-5 border-b border-white/[0.08]">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-wider text-[#60a5fa]">
                      Integrated Studio
                    </span>
                    <h3 className="mt-1 text-2xl font-semibold text-white">
                      EOF IT Solution
                    </h3>
                  </div>
                  <span className="rounded-full bg-blue-500/20 border border-blue-400/40 px-3 py-1 text-xs font-medium text-[#60a5fa]">
                    Recommended
                  </span>
                </div>
                <ul className="space-y-4">
                  {COMPARISON_EOF.map((point, idx) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: -12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="flex items-start gap-3 text-sm text-white/85"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-blue-500/20 text-[#60a5fa]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>

            {/* Traditional Agency Column */}
            <SpotlightCard className="p-7 sm:p-9" delay={0.1}>
              <div>
                <div className="mb-6 pb-5 border-b border-white/[0.06]">
                  <span className="text-xs font-medium uppercase tracking-wider text-white/40">
                    Legacy Model
                  </span>
                  <h3 className="mt-1 text-2xl font-semibold text-white/75">
                    Traditional Agencies
                  </h3>
                </div>
                <ul className="space-y-4">
                  {COMPARISON_TRADITIONAL.map((point, idx) => (
                    <motion.li
                      key={point}
                      initial={{ opacity: 0, x: 12 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.35, delay: idx * 0.05 }}
                      className="flex items-start gap-3 text-sm text-white/45"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-white/[0.05] text-white/35">
                        <Minus className="h-3.5 w-3.5" />
                      </span>
                      <span>{point}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </SpotlightCard>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="reviews" className="relative py-24 md:py-32 section-wash">
        <div className="mx-auto max-w-[1200px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="eyebrow-pill mb-4">Client Reviews</span>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[44px] md:leading-[1.15]">
              Trusted by Founders &amp; Growth Teams
            </h2>
            <p className="mt-4 text-base text-white/65">
              Real feedback from teams shipping websites, apps, video campaigns,
              and SEO engines with us.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {TESTIMONIALS.map((item, idx) => (
              <SpotlightCard key={item.name} className="p-7" delay={idx * 0.08}>
                <div>
                  <div className="flex items-center justify-between mb-5">
                    <div className="flex gap-1 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-amber-400" />
                      ))}
                    </div>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] text-[#60a5fa]">
                      {item.service}
                    </span>
                  </div>
                  <p className="text-base leading-relaxed text-white/80">
                    “{item.quote}”
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/[0.06] flex items-center gap-3.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#2589ff] to-[#071a3d] text-xs font-semibold text-white">
                    {item.initials}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white">{item.name}</div>
                    <div className="text-xs text-white/50">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section id="faq" className="relative py-24 md:py-32">
        <div className="mx-auto max-w-[900px] px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-14"
          >
            <span className="eyebrow-pill mb-4">FAQ</span>
            <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[42px]">
              Frequently Asked Questions
            </h2>
          </motion.div>

          <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {FAQ_ITEMS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <motion.div
                  key={faq.question}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.05 }}
                  className="py-5"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base sm:text-lg font-medium text-white">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-white/50 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#60a5fa]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.24, ease: 'easeOut' }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 pr-8 text-sm sm:text-base leading-relaxed text-white/60">
                          {faq.answer}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
