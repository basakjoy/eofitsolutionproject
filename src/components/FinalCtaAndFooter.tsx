import { ArrowRight, Mail, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionBackground } from './MotionPrimitives';

interface FinalCtaAndFooterProps {
  onOpenModal: (preselectedService?: string) => void;
}

export function FinalCtaAndFooter({ onOpenModal }: FinalCtaAndFooterProps) {
  return (
    <>
      {/* Final CTA */}
      <section className="relative overflow-hidden py-24 md:py-32">
        <SectionBackground src="/backgrounds/bg-1.jpg" opacityClass="opacity-50" />
        <motion.div
          animate={{ opacity: [0.7, 1, 0.7], scale: [1, 1.06, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="pointer-events-none absolute inset-0 cta-radial-glow"
        />
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="relative mx-auto max-w-[1200px] px-6 text-center"
        >
          <span className="eyebrow-pill mb-5">Step Into The EOF World</span>
          <h2 className="mx-auto max-w-3xl text-3xl font-semibold tracking-tight text-white sm:text-5xl md:text-[54px] md:leading-[1.08]">
            Ready to Scale Your Brand From Every Digital Angle?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-base text-white/65">
            Tell us what you&apos;re building—web, mobile app, video, SEO, or
            full-funnel digital marketing—and we&apos;ll send a tailored roadmap
            within 24 hours.
          </p>
          <div className="mt-9 flex justify-center">
            <motion.button
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onOpenModal()}
              className="btn-primary inline-flex items-center gap-2 px-8 py-4 text-sm font-medium cursor-pointer"
            >
              Start Your Project Today
              <ArrowRight className="h-4 w-4" />
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.06] bg-[#0d0d0f] py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-[1200px] px-6"
        >
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Column with Uploaded Logo */}
            <div className="md:col-span-5">
              <a href="#" className="inline-flex items-center gap-3 group">
                <motion.div
                  whileHover={{ scale: 1.06, rotate: -2 }}
                  className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl bg-white p-1 shadow-[0_0_24px_rgba(0,102,255,0.35)] ring-1 ring-blue-400/35"
                >
                  <img
                    src="/logo.jpg"
                    alt="EOF IT Solution logo"
                    className="h-full w-full object-contain"
                  />
                </motion.div>
                <div>
                  <div className="text-base font-bold tracking-tight text-white">
                    EOF <span className="text-[#60a5fa]">IT Solution</span>
                  </div>
                  <div className="text-xs font-medium text-[#60a5fa]/85">
                    Step Into The EOF World
                  </div>
                </div>
              </a>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">
                Full-service digital studio specializing in Web Development, App
                Development, Video Editing, SEO, and Digital Marketing.
              </p>
            </div>

            {/* Services Links */}
            <div className="md:col-span-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
                Services
              </div>
              <ul className="space-y-2.5 text-sm text-white/50">
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Web Development
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    App Development
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    Video Editing
                  </a>
                </li>
                <li>
                  <a href="#services" className="hover:text-white transition-colors">
                    SEO &amp; Marketing
                  </a>
                </li>
              </ul>
            </div>

            {/* Company Links */}
            <div className="md:col-span-2">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
                Company
              </div>
              <ul className="space-y-2.5 text-sm text-white/50">
                <li>
                  <a href="#work" className="hover:text-white transition-colors">
                    Selected Work
                  </a>
                </li>
                <li>
                  <a href="#process" className="hover:text-white transition-colors">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Client Reviews
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-3">
              <div className="text-xs font-semibold uppercase tracking-wider text-white/80 mb-4">
                Contact
              </div>
              <ul className="space-y-3 text-sm text-white/55">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#60a5fa]" />
                  <a
                    href="mailto:hello@eofitsolution.com"
                    className="hover:text-white transition-colors"
                  >
                    hello@eofitsolution.com
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#60a5fa]" />
                  <span>Remote Worldwide</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-14 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/40">
            <span>© {new Date().getFullYear()} EOF IT Solution. All rights reserved.</span>
            <span>Web • Apps • Video Editing • SEO • Digital Marketing</span>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
