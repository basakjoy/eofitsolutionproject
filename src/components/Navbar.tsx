import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
} from 'react';
import {
  ArrowUpRight,
  Briefcase,
  LayoutGrid,
  Menu,
  MessageCircle,
  Route,
  Star,
  Vote,
  X,
} from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
  type Variants,
} from 'framer-motion';
import { SERVICE_PAGES } from '../data/servicePages';

interface NavbarProps {
  onOpenModal: (preselectedService?: string) => void;
}

const NAV_LINKS = [
  { label: 'Services', href: '#services', Icon: LayoutGrid },
  { label: 'Work', href: '#work', Icon: Briefcase },
  { label: 'Process', href: '#process', Icon: Route },
  { label: 'Reviews', href: '#reviews', Icon: Star },
  { label: 'FAQ', href: '#faq', Icon: MessageCircle },
];

const EASE = [0.22, 1, 0.36, 1] as const;
const SPRING = { type: 'spring', stiffness: 380, damping: 34 } as const;

const listVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05, delayChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: 24 },
  show: { opacity: 1, x: 0, transition: { duration: 0.35, ease: EASE } },
};

const focusRing =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#60a5fa]';

const cta = `group relative inline-flex cursor-pointer items-center justify-center gap-1.5 overflow-hidden whitespace-nowrap rounded-full bg-[#2569ff] font-semibold text-white shadow-[0_6px_24px_rgba(37,105,255,0.45),inset_0_1px_0_rgba(255,255,255,0.3)] transition-colors hover:bg-[#3d7bff] ${focusRing}`;

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a
      href="/"
      onClick={onClick}
      aria-label="EOF IT Solution home"
      className={`group flex shrink-0 items-center gap-2.5 rounded-full ${focusRing}`}
    >
      <span className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full bg-white p-1 ring-1 ring-white/30 transition-[rotate,scale] duration-300 group-hover:-rotate-6 group-hover:scale-105">
        <img src="/logo.jpg" alt="" className="h-full w-full object-contain" />
      </span>
      
    </a>
  );
}

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const toggleRef = useRef<HTMLButtonElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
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

  /* While the sidebar is open: lock scroll, Escape closes, focus moves in */
  useEffect(() => {
    if (!mobileOpen) return;
    const toggle = toggleRef.current;
    const onKey = (e: KeyboardEvent) =>
      e.key === 'Escape' && setMobileOpen(false);
    const desktop = window.matchMedia('(min-width: 768px)');
    const onResize = () => desktop.matches && setMobileOpen(false);
    window.addEventListener('keydown', onKey);
    desktop.addEventListener('change', onResize);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener('keydown', onKey);
      desktop.removeEventListener('change', onResize);
      document.body.style.overflow = prev;
      toggle?.focus({ preventScroll: true });
    };
  }, [mobileOpen]);

  /* Keep Tab inside the open sidebar */
  const trapFocus = (e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.key !== 'Tab') return;
    const items = e.currentTarget.querySelectorAll<HTMLElement>('a, button');
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  };

  const close = () => setMobileOpen(false);
  const pillTarget = hovered ?? activeHref;

  return (
    <>
      <motion.header
        layoutRoot
        initial={reduce ? false : { y: -24, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: EASE }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5"
      >
        <div
          className={`pointer-events-auto relative mx-auto flex h-14 items-center justify-between gap-3 overflow-hidden rounded-full border pl-2 pr-2 backdrop-blur-xl backdrop-saturate-150 transition-[max-width,background-color,border-color,box-shadow] duration-500 ease-out ${
            scrolled
              ? 'max-w-[980px] border-white/15 bg-[#050d22]/95 shadow-[0_16px_44px_-12px_rgba(2,10,34,0.65),inset_0_1px_0_rgba(255,255,255,0.1)]'
              : 'max-w-[1200px] border-white/10 bg-[#050d22]/55 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
          }`}
        >
          <Brand />

          {/* Desktop nav */}
          <nav
            className="hidden items-center gap-0.5 md:flex"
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
                  className={`relative whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors lg:px-4 ${focusRing} ${
                    isTarget || isActive ? 'text-white' : 'text-white/65'
                  }`}
                >
                  {isTarget && (
                    <motion.span
                      layoutId="nav-glass-pill"
                      transition={reduce ? { duration: 0 } : SPRING}
                      className="absolute inset-0 rounded-full border border-[#9dbcff]/20 bg-[#3b78ff]/20"
                    />
                  )}
                  <span className="relative">{link.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute inset-x-0 bottom-1 mx-auto h-1 w-1 rounded-full bg-[#8fb4ff] shadow-[0_0_8px_#60a5fa]"
                    />
                  )}
                </a>
              );
            })}
            <a
              href="/amar-nirbachon/"
              onMouseEnter={() => setHovered('/amar-nirbachon/')}
              onFocus={() => setHovered('/amar-nirbachon/')}
              onBlur={() => setHovered(null)}
              className={`relative inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-2 text-[13px] font-medium transition-colors lg:px-4 ${focusRing} ${
                pillTarget === '/amar-nirbachon/' ? 'text-white' : 'text-[#8fb4ff] hover:text-white'
              }`}
            >
              {pillTarget === '/amar-nirbachon/' && (
                <motion.span
                  layoutId="nav-glass-pill"
                  transition={reduce ? { duration: 0 } : SPRING}
                  className="absolute inset-0 rounded-full border border-[#9dbcff]/20 bg-[#3b78ff]/20"
                />
              )}
              <Vote className="relative h-3.5 w-3.5" aria-hidden="true" />
              <span className="relative">আমার নির্বাচন</span>
            </a>
          </nav>

          <div className="hidden shrink-0 md:block">
            <motion.button
              type="button"
              whileHover={reduce ? undefined : { scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => onOpenModal()}
              className={`${cta} h-10 px-4 text-[13px] lg:px-5`}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 -left-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-[400%]"
              />
              <span className="relative">Start a Project</span>
              <ArrowUpRight className="relative h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </motion.button>
          </div>

          {/* Phone: open sidebar */}
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/12 bg-white/[0.07] text-white transition-transform active:scale-90 md:hidden ${focusRing}`}
          >
            <Menu className="h-5 w-5" />
          </button>

          {/* Reading progress */}
          <motion.span
            aria-hidden="true"
            style={{ scaleX: progress }}
            className="absolute inset-x-7 bottom-0 h-px origin-left bg-gradient-to-r from-[#2569ff] to-[#c2f6ff]"
          />
        </div>
      </motion.header>

      {/* Phone sidebar. Kept outside <header> so it can fill the screen. */}
      <AnimatePresence>
        {mobileOpen && (
          <div className="fixed inset-0 z-[60] md:hidden">
            <motion.div
              aria-hidden="true"
              onClick={close}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="absolute inset-0 bg-[#07101f]/70 backdrop-blur-md"
            />

            <motion.aside
              id="mobile-nav"
              role="dialog"
              aria-modal="true"
              aria-label="Navigation menu"
              onKeyDown={trapFocus}
              initial={reduce ? { opacity: 0 } : { x: '100%' }}
              animate={reduce ? { opacity: 1 } : { x: 0 }}
              exit={reduce ? { opacity: 0 } : { x: '100%' }}
              transition={reduce ? { duration: 0.15 } : SPRING}
              // Swipe right to close
              drag={reduce ? false : 'x'}
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={{ left: 0, right: 0.7 }}
              onDragEnd={(_, info) => {
                if (info.offset.x > 90 || info.velocity.x > 500) close();
              }}
              className="absolute inset-y-0 right-0 flex w-[min(84vw,340px)] flex-col overflow-y-auto overscroll-contain rounded-l-[28px] border-l border-[#b5caff]/20 bg-[linear-gradient(165deg,rgba(24,54,105,0.98)_0%,rgba(10,31,67,0.98)_48%,rgba(7,23,48,0.99)_100%)] px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-3 text-white shadow-[-24px_0_60px_rgba(3,10,28,0.58)] backdrop-blur-2xl"
            >
              <div className="flex items-center justify-between">
                <Brand onClick={close} />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close navigation"
                  className={`flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#b5caff]/15 bg-[#c6d6ff]/10 text-[#eaf1ff] transition-[background-color,border-color,transform] active:scale-90 hover:border-[#b5caff]/30 hover:bg-[#c6d6ff]/15 ${focusRing}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <motion.nav
                aria-label="Mobile"
                variants={listVariants}
                initial="hidden"
                animate="show"
                className="mt-7 flex flex-col gap-1.5"
              >
                {NAV_LINKS.map(({ label, href, Icon }) => {
                  const isActive = activeHref === href;
                  return (
                    <motion.a
                      key={href}
                      variants={itemVariants}
                      href={href}
                      onClick={close}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex items-center gap-3 rounded-2xl border p-2 pr-4 text-base font-medium transition-colors active:bg-white/10 ${focusRing} ${
                        isActive
                          ? 'border-[#91b9ff]/35 bg-[#3978dc]/18 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]'
                          : 'border-transparent text-[#cad6ec] hover:border-[#b5caff]/10 hover:bg-[#c6d6ff]/[0.06]'
                      }`}
                    >
                      <span
                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                          isActive ? 'bg-[#3978dc] text-white shadow-[0_6px_16px_rgba(57,120,220,0.28)]' : 'bg-[#c6d6ff]/10 text-[#b9c8e4]'
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                      </span>
                      <span className="flex-1">{label}</span>
                      <ArrowUpRight
                        className="h-4 w-4 text-white/35"
                        aria-hidden="true"
                      />
                    </motion.a>
                  );
                })}
                <motion.a
                  variants={itemVariants}
                  href="/amar-nirbachon/"
                  onClick={close}
                  className={`flex items-center gap-3 rounded-2xl border border-[#91b9ff]/30 bg-[#3978dc]/15 p-2 pr-4 text-base font-medium text-white transition-colors hover:bg-[#3978dc]/25 ${focusRing}`}
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3978dc] text-white shadow-[0_6px_16px_rgba(57,120,220,0.28)]">
                    <Vote className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="flex-1">আমার নির্বাচন</span>
                  <ArrowUpRight className="h-4 w-4 text-white/60" aria-hidden="true" />
                </motion.a>
                <div className="mt-3 border-t border-white/10 pt-4">
                  <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#9fb1d2]">Services</p>
                  {SERVICE_PAGES.map((service) => (
                    <motion.a
                      key={service.slug}
                      variants={itemVariants}
                      href={`/services/${service.slug}/`}
                      onClick={close}
                      className={`flex rounded-xl px-3 py-2.5 text-sm font-medium text-[#cad6ec] transition-colors hover:bg-[#c6d6ff]/10 hover:text-white ${focusRing}`}
                    >
                      {service.title}
                    </motion.a>
                  ))}
                </div>
              </motion.nav>

              <div className="mt-auto pt-6">
                <div className="rounded-3xl border border-[#b5caff]/15 bg-[linear-gradient(135deg,rgba(198,214,255,0.09),rgba(198,214,255,0.04))] p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                  <p className="text-sm leading-6 text-[#cad6ec]">
                    Have an idea? Let’s build it together.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      onOpenModal();
                    }}
                    className={`${cta} mt-3 h-12 w-full text-sm`}
                  >
                    Start a Project
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}