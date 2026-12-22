import {
  ArrowRight,
  Facebook,
  Instagram,
  Linkedin,
  Mail,
  MapPin,
  Youtube,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { SectionBackground } from './MotionPrimitives';

interface FinalCtaAndFooterProps {
  onOpenModal: (preselectedService?: string) => void;
}

const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://www.instagram.com/eofitsolution1', Icon: Instagram },
  { label: 'Facebook', href: 'https://www.facebook.com/eofitsolution1', Icon: Facebook },
  { label: 'LinkedIn', href: '', Icon: Linkedin },
  { label: 'YouTube', href: '', Icon: Youtube },
];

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
      <footer className="relative isolate overflow-hidden border-t border-slate-200 bg-gradient-to-b from-slate-50 to-white py-14 md:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-32 -top-24 h-72 w-72 rounded-full bg-blue-200/35 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-36 -right-20 h-80 w-80 rounded-full bg-sky-100/70 blur-3xl"
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.5 }}
          className="relative mx-auto max-w-[1200px] px-6"
        >
          <div className="grid gap-12 border-b border-slate-200 pb-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-4">
              <a href="/" className="inline-flex items-center gap-3 group">
                <motion.div
                  whileHover={{ scale: 1.06, rotate: -2 }}
                  className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl border border-blue-100 bg-white p-1 shadow-sm shadow-blue-900/10"
                >
                  <img
                    src="/logo.jpg"
                    alt="EOF IT Solution logo"
                    className="h-full w-full object-contain"
                  />
                </motion.div>
                <div>
                  <div className="text-base font-bold tracking-tight text-slate-900">
                    EOF <span className="text-blue-600">IT Solution</span>
                  </div>
                  <div className="text-xs font-medium text-blue-600/80">
                    Step Into The EOF World
                  </div>
                </div>
              </a>
              <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-600">
                Full-service digital studio specializing in Web Development, App
                Development, Video Editing, SEO, and Digital Marketing.
              </p>

              <section className="mt-7" aria-labelledby="footer-social-heading">
                <h2
                  id="footer-social-heading"
                  className="text-xs font-semibold uppercase tracking-[0.16em] text-slate-500"
                >
                  Connect with us
                </h2>
                <div className="mt-3 flex items-center gap-2">
                  {SOCIAL_LINKS.map(({ label, href, Icon }) => {
                    const className =
                      'flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white/80 text-slate-500 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:bg-blue-50 hover:text-blue-600 hover:shadow-md';

                    return href ? (
                      <a
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`EOF IT Solution on ${label}`}
                        className={className}
                      >
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span
                        key={label}
                        title={`Add the ${label} profile URL in SOCIAL_LINKS`}
                        aria-hidden="true"
                        className={`${className} cursor-default`}
                      >
                        <Icon className="h-4 w-4" />
                      </span>
                    );
                  })}
                </div>
              </section>
            </div>

            <div className="lg:col-span-2">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-900">
                Services
              </h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>
                  <a href="/services/web-development/" className="transition-colors hover:text-blue-600">
                    Web Development
                  </a>
                </li>
                <li>
                  <a href="/services/app-development/" className="transition-colors hover:text-blue-600">
                    App Development
                  </a>
                </li>
                <li>
                  <a href="/services/video-editing/" className="transition-colors hover:text-blue-600">
                    Video Editing
                  </a>
                </li>
                <li>
                  <a href="/services/technical-seo/" className="transition-colors hover:text-blue-600">
                    Technical SEO
                  </a>
                </li>
                <li>
                  <a href="/services/digital-marketing/" className="transition-colors hover:text-blue-600">
                    Digital Marketing
                  </a>
                </li>
                <li>
                  <a href="/services/ui-ux-design/" className="transition-colors hover:text-blue-600">
                    UI/UX Design
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-2">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-900">
                Explore
              </h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li>
                  <a href="#work" className="transition-colors hover:text-blue-600">
                    Selected Work
                  </a>
                </li>
                <li>
                  <a href="#process" className="transition-colors hover:text-blue-600">
                    Process
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="transition-colors hover:text-blue-600">
                    Client Reviews
                  </a>
                </li>
                <li>
                  <a href="#faq" className="transition-colors hover:text-blue-600">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-[0.16em] text-slate-900">
                Let&apos;s connect
              </h2>
              <a
                href="mailto:eofitsolution@gmail.com"
                className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 p-4 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md"
              >
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                  <Mail className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="min-w-0">
                  <span className="block text-xs font-medium text-slate-500">
                    Email our team
                  </span>
                  <span className="mt-0.5 block truncate text-sm font-semibold text-slate-900">
                    eofitsolution@gmail.com
                  </span>
                </span>
                <ArrowRight className="ml-auto h-4 w-4 shrink-0 text-blue-500 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </a>
              <div className="mt-4 flex items-center gap-2 text-sm text-slate-600">
                <MapPin className="h-4 w-4 text-blue-500" aria-hidden="true" />
                <span>Remote Worldwide</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-3 pt-6 text-xs text-slate-500 sm:flex-row">
            <span>
              © {new Date().getFullYear()} EOF IT Solution. All rights reserved.
            </span>
            <span className="text-center sm:text-right">
              Web · Apps · Video Editing · SEO · Digital Marketing
            </span>
          </div>
        </motion.div>
      </footer>
    </>
  );
}
