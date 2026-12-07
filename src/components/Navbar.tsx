import { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';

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

export function Navbar({ onOpenModal }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 inset-x-0 z-50 border-b border-white/[0.06] bg-[#04070d]/80 backdrop-blur-xl">
      {/* Scroll Progress Indicator */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#0066ff] via-[#60a5fa] to-[#2589ff]"
        style={{ scaleX }}
      />

      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-6">
        {/* Brand Mark with Uploaded Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <motion.div
            whileHover={{ scale: 1.06, rotate: -2 }}
            whileTap={{ scale: 0.96 }}
            className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl bg-white p-0.5 shadow-[0_0_20px_rgba(0,102,255,0.4)] ring-1 ring-blue-400/40"
          >
            <img
              src="/logo.jpg"
              alt="EOF IT Solution logo"
              className="h-full w-full object-contain"
            />
          </motion.div>
          <div className="leading-tight">
            <div className="text-[15px] font-bold tracking-tight text-white">
              EOF <span className="text-[#60a5fa]">IT Solution</span>
            </div>
            <div className="text-[10px] font-medium tracking-wide text-[#60a5fa]/85">
              Step Into The EOF World
            </div>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-[13px] font-medium text-white/70 transition-colors duration-200 hover:text-white group py-1"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 h-[1.5px] w-0 bg-[#2589ff] transition-all duration-200 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => onOpenModal()}
            className="btn-primary inline-flex items-center gap-1.5 px-4 py-2 text-[13px] font-medium cursor-pointer"
          >
            Start a Project
            <ArrowUpRight className="h-3.5 w-3.5" />
          </motion.button>
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden rounded-lg border border-white/10 p-2 text-white/80 hover:text-white cursor-pointer"
          aria-label="Toggle navigation"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden border-t border-white/[0.06] bg-[#080d16]/95 backdrop-blur-xl px-6"
          >
            <div className="flex flex-col gap-4 py-5">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-sm font-medium text-white/75 hover:text-white"
                >
                  {link.label}
                </a>
              ))}
              <button
                onClick={() => {
                  setMobileOpen(false);
                  onOpenModal();
                }}
                className="btn-primary mt-2 inline-flex items-center justify-center gap-1.5 px-5 py-2.5 text-sm font-medium cursor-pointer"
              >
                Start a Project
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
