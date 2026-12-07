import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useMotionValueEvent,
  useReducedMotion,
  type Variants,
} from 'framer-motion';

interface NavbarProps {
  onOpenModal: (preselectedService?: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'FAQ', href: '#faq' },
];

const EASE = [0.22, 1, 0.36, 1] as const;

const drawerVariants: Variants = {
  hidden: { opacity: 0, y: -12, scale: 0.98 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.28, ease: EASE, staggerChildren: 0.05, delayChildren: 0.08 },
  },
  exit: { opacity: 0, y: -8, scale: 0.98, transition: { duration: 0.18 } },
};

const drawerItem: Variants = {
  hidden: { opacity: 0, x: -10 },
  show: { opacity: 1, x: 0, transition: { duration: 0.3, ease: EASE } },
};

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const reduce = useReducedMotion();

  /* "scrolled" state */
  const { scrollY } = useScroll();
  useMotionValueEvent(scrollY, 'change', (y) => setScrolled(y > 24));

  /* Highlight the link of the section currently in view */
  useEffect(() => {
    const targets = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => el !== null,
    );
    if (!targets.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveHref(`#${e.target.id}`);
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    const onTop = () => window.scrollY < 120 && setActiveHref(null);
    window.addEventListener('scroll', onTop, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onTop);
    };
  }, []);

  /* Close mobile menu with Escape; lock body scroll while open */
  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [mobileOpen]);

  const pillTarget = hovered ?? activeHref;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <motion.div
        initial={{ y: -40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative mx-auto max-w-[1200px]"
      >
        {/* Glass bar */}
        <div
          className={`relative overflow-hidden rounded-2xl border backdrop-blur-2xl backdrop-saturate-150 transition-all duration-500 md:rounded-full ${
            scrolled
              ? 'border-white/15 bg-[#0a0c12]/60 shadow-[0_12px_40px_-12px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.03)_inset]'
              : 'border-white/10 bg-white/[0.05] shadow-[0_8px_32px_-12px_rgba(0,0,0,0.5)]'
          }`}
        >
          {/* Glass highlights */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.10] via-white/[0.02] to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute -left-10 -top-16 h-32 w-56 rounded-full bg-[#0066ff]/20 blur-3xl"
          />

          <div
            className={`relative flex items-center justify-between gap-4 px-3 pl-3 pr-3 transition-[height] duration-500 md:pl-3 md:pr-2.5 ${
              scrolled ? 'h-14' : 'h-16'
            }`}
          >
            {/* Brand */}
            <a href="#" className="group flex items-center gap-3" aria-label="EOF IT Solution home">
              <motion.div
                whileHover={reduce ? undefined : { scale: 1.06, rotate: -3 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-[0_0_22px_rgba(0,102,255,0.45)] ring-1 ring-white/30"
              >
                <img src="/logo.jpg" alt="" className="h-full w-full object-contain" />
              </motion.div>
              <span className="hidden text-sm font-semibold tracking-tight text-white sm:block">
                EOF <span className="font-normal text-white/60">IT Solution</span>
              </span>
            </a>

            {/* Desktop nav */}
            <nav
              className="hidden items-center gap-1 md:flex"
              aria-label="Main"
              onMouseLeave={() => setHovered(null)}
            >
              {NAV_LINKS.map((link) => {
                const isTarget = pillTarget === link.href;
                const isActive = activeHref === link.href;
                return (
                  <a
                    key={link.href}
                    href={link.href}
                    onMouseEnter={() => setHovered(link.href)}
                    onFocus={() => setHovered(link.href)}
                    onBlur={() => setHovered(null)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`relative rounded-full px-4 py-2 text-[13px] font-medium transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa] ${
                      isTarget ? 'text-white' : 'text-white/60'
                    }`}
                  >
                    {isTarget && (
                      <motion.span
                        layoutId="nav-glass-pill"
                        transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        className="absolute inset-0 rounded-full border border-white/10 bg-white/[0.09] shadow-[inset_0_1px_0_rgba(255,255,255,0.18)]"
                      />
                    )}
                    <span className="relative z-10">{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="nav-active-dot"
                        className="absolute bottom-1 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[#60a5fa] shadow-[0_0_8px_#60a5fa]"
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden items-center md:flex">
              <motion.button
                whileHover={reduce ? undefined : { scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => onOpenModal()}
                className="btn-primary group relative inline-flex cursor-pointer items-center gap-1.5 overflow-hidden !rounded-full px-6 py-2.5 text-[13px] font-medium shadow-[0_0_24px_rgba(0,102,255,0.45)]"
              >
                {/* Shine sweep on hover */}
                <span
                  aria-hidden
                  className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent transition-transform duration-700 group-hover:translate-x-[400%]"
                />
                <span className="relative">Start a Project</span>
                <ArrowUpRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </motion.button>
            </div>

            {/* Mobile toggle */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="cursor-pointer rounded-full border border-white/10 bg-white/[0.06] p-2.5 text-white/80 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa] md:hidden"
              aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'x' : 'menu'}
                  initial={{ rotate: -80, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 80, opacity: 0 }}
                  transition={{ duration: 0.16 }}
                  className="block"
                >
                  {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              id="mobile-nav"
              variants={drawerVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="relative mt-2 overflow-hidden rounded-3xl border border-white/12 bg-[#0a0c12]/70 p-3 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.8)] backdrop-blur-2xl backdrop-saturate-150 md:hidden"
            >
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.08] to-transparent"
              />
              <div className="relative flex flex-col">
                {NAV_LINKS.map((link) => (
                  <motion.a
                    key={link.href}
                    variants={drawerItem}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={`flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-medium transition-colors hover:bg-white/[0.07] hover:text-white ${
                      activeHref === link.href ? 'bg-white/[0.06] text-white' : 'text-white/70'
                    }`}
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4 text-white/30" />
                  </motion.a>
                ))}
                <motion.button
                  variants={drawerItem}
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenModal();
                  }}
                  className="btn-primary mt-2 inline-flex cursor-pointer items-center justify-center gap-1.5 !rounded-full px-6 py-3.5 text-sm font-medium"
                >
                  Start a Project
                  <ArrowUpRight className="h-4 w-4" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </header>
  );
}