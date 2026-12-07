import { useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { motion } from 'framer-motion';

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  featured?: boolean;
  delay?: number;
}

/**
 * Interactive card with mouse-tracking electric blue spotlight and viewport reveal.
 */
export function SpotlightCard({
  children,
  className = '',
  featured = false,
  delay = 0,
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -5 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={`relative overflow-hidden ${
        featured ? 'surface-card-featured' : 'surface-card'
      } ${className}`}
    >
      {/* Mouse-tracking spotlight */}
      <div
        className="pointer-events-none absolute -inset-px transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(380px circle at ${pos.x}px ${pos.y}px, rgba(37, 137, 255, 0.16), transparent 65%)`,
        }}
      />
      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

/**
 * Subtle site-wide drifting ambient blue orbs behind the entire page.
 */
export function AmbientBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <motion.div
        animate={{
          x: [0, 60, -30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 1.12, 0.96, 1],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 left-1/4 h-[520px] w-[520px] rounded-full bg-[#0066ff]/[0.07] blur-[140px]"
      />
      <motion.div
        animate={{
          x: [0, -50, 35, 0],
          y: [0, -45, 30, 0],
          scale: [1, 0.92, 1.08, 1],
        }}
        transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 -right-32 h-[480px] w-[480px] rounded-full bg-[#2589ff]/[0.06] blur-[140px]"
      />
      <motion.div
        animate={{
          x: [0, 40, -40, 0],
          y: [0, -30, 40, 0],
        }}
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-40 left-1/3 h-[500px] w-[500px] rounded-full bg-[#0066ff]/[0.06] blur-[150px]"
      />
    </div>
  );
}

interface SectionBackgroundProps {
  src: string;
  opacityClass?: string;
  overlayClassName?: string;
  edgeFadeClassName?: string;
}

/**
 * Animated section background image with smooth edge vignettes for dark-mode legibility.
 */
export function SectionBackground({
  src,
  opacityClass = 'opacity-55',
  overlayClassName = 'bg-white/95',
  edgeFadeClassName = 'bg-gradient-to-b from-white/70 via-transparent to-white/70',
}: SectionBackgroundProps) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <motion.img
        src={src}
        alt=""
        aria-hidden="true"
        animate={{ scale: [1.02, 1.08, 1.02] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        className={`h-full w-full object-cover ${opacityClass}`}
      />
      <div className={`absolute inset-0 ${overlayClassName}`} />
      <div className={`absolute inset-0 ${edgeFadeClassName}`} />
    </div>
  );
}
