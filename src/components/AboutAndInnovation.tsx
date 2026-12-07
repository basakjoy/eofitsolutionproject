import { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Smartphone,
  Film,
  Search,
  TrendingUp,
  Layers,
  Zap,
  ShieldCheck,
  BarChart3,
  Clock,
  Play,
  Pause,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';
import {
  AnimatePresence,
  animate,
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'framer-motion';
import { SpotlightCard } from './MotionPrimitives';

interface AboutAndInnovationProps {
  onOpenModal: (preselectedService?: string) => void;
}

/* ---------- Half-circle slideshow data ---------- */

interface Slide {
  Icon: LucideIcon;
  label: string;
  service: string;
  title: string;
  description: string;
}

const SLIDES: Slide[] = [
  {
    Icon: Code2,
    label: 'Web Dev',
    service: 'Web Development',
    title: 'Web Development',
    description:
      'Fast, accessible React and Next.js builds engineered for Core Web Vitals and conversion.',
  },
  {
    Icon: Smartphone,
    label: 'App Dev',
    service: 'App Development',
    title: 'App Development',
    description:
      'Cross-platform apps with a native feel, clean APIs, and release pipelines that ship every week.',
  },
  {
    Icon: Film,
    label: 'Video Edit',
    service: 'Video Editing',
    title: 'Video Editing',
    description:
      'Retention-focused edits with motion graphics and sound design, paced for Reels, TikTok, and YouTube.',
  },
  {
    Icon: Search,
    label: 'SEO',
    service: 'Technical & Growth SEO',
    title: 'Technical & Growth SEO',
    description:
      'Technical audits, structured data, and content systems that compound organic traffic over time.',
  },
  {
    Icon: TrendingUp,
    label: 'Marketing',
    service: 'Digital Marketing',
    title: 'Digital Marketing',
    description:
      'Paid and lifecycle campaigns tied to revenue, landing on pages built to convert.',
  },
  {
    Icon: Layers,
    label: 'UI/UX',
    service: 'UI/UX & Brand Systems',
    title: 'UI/UX & Brand Systems',
    description:
      'Interface and brand systems that keep every touchpoint consistent and quick to extend.',
  },
];

const N = SLIDES.length;
const STEP_DEG = 38; // angular gap between neighbouring slides
const PERIOD = N * STEP_DEG; // full wrap length of the carousel
const AUTOPLAY_MS = 4500;

const mod = (a: number, n: number) => ((a % n) + n) % n;

/** Wrap an angle into [-PERIOD/2, PERIOD/2) so slides re-enter from the far side. */
const wrapAngle = (d: number) => mod(d + PERIOD / 2, PERIOD) - PERIOD / 2;

/* ---------- Helpers ---------- */

function useElementWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    setWidth(el.clientWidth);
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

/* ---------- One slide riding the arc ---------- */

interface ArcItemProps {
  slide: Slide;
  index: number;
  angle: MotionValue<number>;
  radius: number;
  size: number;
  cy: number;
  isActive: boolean;
  onSelect: () => void;
}

function ArcItem({ slide, index, angle, radius, size, cy, isActive, onSelect }: ArcItemProps) {
  const { Icon, label } = slide;

  // Everything is derived from one shared angle, so slides travel along the true arc.
  const pose = useTransform(angle, (a) => {
    const w = wrapAngle(index * STEP_DEG - a);
    const rad = (w * Math.PI) / 180;
    const abs = Math.abs(w) / STEP_DEG;
    const t = Math.min(abs, 2);
    return {
      x: radius * Math.sin(rad),
      y: cy - radius * Math.cos(rad) - size / 2,
      scale: 1.28 - 0.28 * t,
      opacity: Math.max(0, Math.min(1, 2.6 - abs)) * (1 - 0.12 * abs),
      z: Math.round(20 - abs * 4),
    };
  });
  const x = useTransform(pose, (p) => p.x);
  const y = useTransform(pose, (p) => p.y);
  const scale = useTransform(pose, (p) => p.scale);
  const opacity = useTransform(pose, (p) => p.opacity);
  const zIndex = useTransform(pose, (p) => p.z);
  const interactive = useTransform(pose, (p) => (p.opacity > 0.15 ? 'auto' : 'none'));

  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-label={`${label}${isActive ? ' (selected)' : ''}`}
      aria-current={isActive ? 'true' : undefined}
      style={{
        x,
        y,
        scale,
        opacity,
        zIndex,
        pointerEvents: interactive,
        width: size,
        height: size,
        marginLeft: -size / 2,
      }}
      whileTap={{ scale: 0.94 }}
      className={`absolute left-0 top-0 flex cursor-pointer items-center justify-center rounded-2xl border transition-[border-color,box-shadow,background] duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
        isActive
          ? 'border-blue-400/80 bg-gradient-to-b from-[#132444] to-[#08101e] shadow-[0_0_36px_rgba(0,102,255,0.55)]'
          : 'border-white/10 bg-gradient-to-b from-[#121c2d] to-[#080d16] shadow-[0_0_20px_rgba(0,102,255,0.18)] hover:border-blue-400/40'
      }`}
    >
      <Icon className={isActive ? 'h-6 w-6 text-[#93c5fd]' : 'h-5 w-5 text-[#60a5fa]'} />
    </motion.button>
  );
}

/* ---------- Section ---------- */

export function AboutAndInnovation({ onOpenModal }: AboutAndInnovationProps) {
  const reduceMotion = !!useReducedMotion();

  const [optimizedView, setOptimizedView] = useState(true);
  const [timelinePlaying, setTimelinePlaying] = useState(true);

  /* Carousel state: `step` is unwrapped so the dome always rotates the short way round. */
  const [step, setStep] = useState(0);
  const [paused, setPaused] = useState(false);
  const active = mod(step, N);
  const slide = SLIDES[active];

  const go = (delta: number) => setStep((s) => s + delta);
  const select = (i: number) => {
    const raw = mod(i - step, N);
    go(raw > N / 2 ? raw - N : raw);
  };

  const target = useMotionValue(0);
  const spring = useSpring(target, { stiffness: 90, damping: 18, mass: 0.8 });
  const angle = reduceMotion ? target : spring;
  useEffect(() => {
    target.set(step * STEP_DEG);
  }, [step, target]);

  useEffect(() => {
    if (paused || reduceMotion) return;
    const id = window.setInterval(() => setStep((s) => s + 1), AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [paused, reduceMotion]);

  /* Dome geometry follows the available width (quantised so items only remount in coarse steps). */
  const [stageRef, stageWidth] = useElementWidth<HTMLDivElement>();
  const radius = Math.round(Math.max(110, Math.min(stageWidth * 0.42, 330)) / 10) * 10;
  const size = radius < 190 ? 52 : 64;
  const cy = radius + size;
  const stageHeight = cy + size;
  const pad = size;
  const svgWidth = 2 * radius + 2 * pad;
  const cxSvg = radius + pad;

  /* Video timeline playhead: pauses and resumes from where it stopped. */
  const playheadPos = useMotionValue(4);
  const playheadLeft = useTransform(playheadPos, (v) => `${v}%`);
  const playheadAnim = useRef<AnimationPlaybackControls | null>(null);
  useEffect(() => {
    const controls = animate(playheadPos, 96, {
      duration: 3.5,
      repeat: Infinity,
      repeatType: 'reverse',
      ease: 'linear',
    });
    playheadAnim.current = controls;
    return () => controls.stop();
  }, [playheadPos]);
  useEffect(() => {
    if (timelinePlaying && !reduceMotion) playheadAnim.current?.play();
    else playheadAnim.current?.pause();
  }, [timelinePlaying, reduceMotion]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      go(1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      go(-1);
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <section aria-labelledby="about-heading" className="relative py-24 md:py-32">
        <div className="mx-auto max-w-[1200px] px-6">
          {/* Intro statement */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <span className="eyebrow-pill mb-5">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#60a5fa] motion-reduce:animate-none"
              />
              Why EOF IT Solution
            </span>
            <h2
              id="about-heading"
              className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[44px] md:leading-[1.15]"
            >
              One cohesive studio for engineering, content, and measurable growth.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-pretty text-base leading-relaxed text-white/65">
              Stop juggling disconnected freelancers. Our engineers, video editors, and growth
              strategists work in one unified sprint cycle so your product, story, and
              acquisition channels compound together.
            </p>
            <div className="mt-8">
              <motion.button
                type="button"
                whileHover={{ scale: 1.04, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                onClick={() => onOpenModal()}
                className="btn-primary cursor-pointer px-6 py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Book a Strategy Call
              </motion.button>
            </div>
          </motion.div>

          {/* Half-circle slideshow */}
          <div className="mt-24 text-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5 }}
            >
              <span className="eyebrow-pill mb-4">
                <Zap className="h-3 w-3" aria-hidden="true" />
                Packed with Execution
              </span>
              <h2 className="mx-auto max-w-2xl text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[42px] md:leading-[1.15]">
                Built to Ship Faster &amp; Convert Higher
              </h2>
            </motion.div>

            <div
              role="group"
              aria-roledescription="carousel"
              aria-label="Our services"
              onKeyDown={onKeyDown}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              onFocus={() => setPaused(true)}
              onBlur={() => setPaused(false)}
              className="mt-10"
            >
              {/* Dome */}
              <motion.div
                ref={stageRef}
                onPanEnd={(_, info) => {
                  if (Math.abs(info.offset.x) < 40) return;
                  go(info.offset.x < 0 ? 1 : -1);
                }}
                className="relative mx-auto w-full max-w-[860px] touch-pan-y select-none"
                style={{ height: stageWidth ? stageHeight : 240 }}
              >
                {stageWidth > 0 && (
                  <>
                    {/* Track, glow and concentric guides */}
                    <svg
                      aria-hidden="true"
                      width={svgWidth}
                      height={stageHeight}
                      viewBox={`0 0 ${svgWidth} ${stageHeight}`}
                      className="pointer-events-none absolute left-1/2 top-0 -translate-x-1/2"
                    >
                      <defs>
                        <radialGradient id="dome-glow" cx="50%" cy="100%" r="100%">
                          <stop offset="0%" stopColor="#0066ff" stopOpacity="0.22" />
                          <stop offset="100%" stopColor="#0066ff" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="arc-stroke" x1="0" y1="0" x2="1" y2="0">
                          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0" />
                          <stop offset="50%" stopColor="#60a5fa" stopOpacity="0.7" />
                          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0" />
                        </linearGradient>
                      </defs>
                      <path
                        d={`M ${cxSvg - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cxSvg + radius} ${cy} Z`}
                        fill="url(#dome-glow)"
                      />
                      <path
                        d={`M ${cxSvg - radius * 0.7} ${cy} A ${radius * 0.7} ${radius * 0.7} 0 0 1 ${cxSvg + radius * 0.7} ${cy}`}
                        fill="none"
                        stroke="rgba(255,255,255,0.08)"
                        strokeDasharray="2 7"
                        strokeLinecap="round"
                      />
                      <motion.path
                        d={`M ${cxSvg - radius} ${cy} A ${radius} ${radius} 0 0 1 ${cxSvg + radius} ${cy}`}
                        fill="none"
                        stroke="url(#arc-stroke)"
                        strokeWidth="1.5"
                        initial={{ pathLength: 0 }}
                        whileInView={{ pathLength: 1 }}
                        viewport={{ once: true, amount: 0.4 }}
                        transition={{ duration: 1.4, ease: 'easeOut' }}
                      />
                    </svg>

                    {/* Slides, centred on the dome's midpoint */}
                    <div className="absolute inset-x-0 top-0" style={{ height: stageHeight }}>
                      <div className="absolute left-1/2 top-0">
                        {SLIDES.map((s, i) => (
                          <ArcItem
                            key={`${s.label}-${radius}-${size}`}
                            slide={s}
                            index={i}
                            angle={angle}
                            radius={radius}
                            size={size}
                            cy={cy}
                            isActive={i === active}
                            onSelect={() => select(i)}
                          />
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Active slide, shown inside the dome on larger screens */}
                <div
                  className="absolute inset-x-0 flex justify-center px-4"
                  style={{ top: cy - radius * 0.38 }}
                >
                  <div className="hidden max-w-md md:block" aria-live={paused ? 'polite' : 'off'}>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={slide.label}
                        initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
                        transition={{ duration: 0.3 }}
                      >
                        <h3 className="text-xl font-semibold text-white">{slide.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-white/65">
                          {slide.description}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>

              {/* Slide text on small screens (no room inside the dome) */}
              <div
                className="mx-auto mt-2 min-h-[96px] max-w-md md:hidden"
                aria-live={paused ? 'polite' : 'off'}
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={slide.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    <h3 className="text-lg font-semibold text-white">{slide.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-white/65">{slide.description}</p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Controls */}
              <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  aria-label="Previous service"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>

                <div className="flex items-center gap-2" role="tablist" aria-label="Choose a service">
                  {SLIDES.map((s, i) => (
                    <button
                      key={s.label}
                      type="button"
                      role="tab"
                      aria-selected={i === active}
                      aria-label={s.label}
                      onClick={() => select(i)}
                      className="group flex h-4 cursor-pointer items-center focus-visible:outline-none"
                    >
                      <motion.span
                        animate={{
                          width: i === active ? 22 : 6,
                          backgroundColor: i === active ? '#60a5fa' : 'rgba(255,255,255,0.25)',
                        }}
                        transition={{ type: 'spring', stiffness: 300, damping: 24 }}
                        className="block h-1.5 rounded-full group-focus-visible:ring-2 group-focus-visible:ring-blue-400"
                      />
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => go(1)}
                  aria-label="Next service"
                  className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/[0.03] text-white/70 transition-colors hover:border-blue-400/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-6">
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.04, y: -2 }}
                  whileTap={{ scale: 0.97 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                  onClick={() => onOpenModal(slide.service)}
                  className="btn-secondary group inline-flex cursor-pointer items-center gap-2 px-6 py-3 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                >
                  Inquire about {slide.label}
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </motion.button>
              </div>
            </div>
          </div>

          {/* Spotlight bento cards */}
          <div className="mt-20 grid gap-6 md:grid-cols-3">
            {/* Card 1: Core Web Vitals toggle */}
            <SpotlightCard className="p-6" delay={0}>
              <div className="mb-6 rounded-2xl border border-white/[0.06] bg-[#060a12] p-5">
                <div className="mb-3 flex items-center justify-between text-xs text-white/60">
                  <span>Core Web Vitals</span>
                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.94 }}
                    onClick={() => setOptimizedView((v) => !v)}
                    aria-pressed={optimizedView}
                    aria-label={`Showing ${optimizedView ? 'after' : 'before'} scores. Toggle comparison`}
                    className="cursor-pointer rounded-full border border-blue-400/40 bg-blue-500/20 px-2.5 py-0.5 text-[11px] font-medium text-[#60a5fa] transition-colors hover:bg-blue-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {optimizedView ? 'After EOF: 99/100' : 'Before: 54/100'}
                  </motion.button>
                </div>
                <div className="space-y-2.5">
                  {[
                    { label: 'LCP Speed', pct: optimizedView ? 97 : 48 },
                    { label: 'SEO Readiness', pct: optimizedView ? 100 : 62 },
                    { label: 'Accessibility', pct: optimizedView ? 98 : 71 },
                  ].map((bar) => (
                    <div key={bar.label}>
                      <div className="mb-1 flex justify-between text-[11px] text-white/65">
                        <span>{bar.label}</span>
                        <span className="tabular-nums">{bar.pct}%</span>
                      </div>
                      <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${bar.pct}%` }}
                          animate={{ width: `${bar.pct}%` }}
                          viewport={{ once: true }}
                          transition={{ type: 'spring', stiffness: 120, damping: 18 }}
                          className={`h-full rounded-full ${
                            optimizedView
                              ? 'bg-gradient-to-r from-[#0066ff] to-[#60a5fa]'
                              : 'bg-white/30'
                          }`}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Performance-First Engineering</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Click the score badge above to compare legacy builds vs. our sub-second React,
                  Next.js, and mobile engineering.
                </p>
              </div>
            </SpotlightCard>

            {/* Card 2: Video timeline */}
            <SpotlightCard featured className="p-6" delay={0.08}>
              <div className="mb-6 rounded-2xl border border-blue-500/25 bg-[#060a12] p-5">
                <div className="mb-4 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setTimelinePlaying((v) => !v)}
                    aria-pressed={timelinePlaying}
                    aria-label={timelinePlaying ? 'Pause timeline preview' : 'Play timeline preview'}
                    className="flex cursor-pointer items-center gap-2 rounded-md text-xs font-medium text-white/85 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    <motion.span
                      whileTap={{ scale: 0.9 }}
                      className="flex h-6 w-6 items-center justify-center rounded-full bg-[#0066ff] text-white"
                    >
                      {timelinePlaying ? (
                        <Pause className="h-3 w-3" aria-hidden="true" />
                      ) : (
                        <Play className="ml-0.5 h-3 w-3" aria-hidden="true" />
                      )}
                    </motion.span>
                    <span>4K Timeline Render</span>
                  </button>
                  <span className="font-mono text-[11px] text-[#60a5fa]">
                    {timelinePlaying ? 'PLAYING' : 'PAUSED'}
                  </span>
                </div>

                <div className="relative space-y-2 overflow-hidden" aria-hidden="true">
                  <motion.div
                    style={{ left: playheadLeft }}
                    className="pointer-events-none absolute bottom-0 top-0 z-10 w-0.5 bg-[#60a5fa] shadow-[0_0_8px_#60a5fa]"
                  />
                  <div className="flex gap-1.5">
                    <div className="flex h-6 w-2/5 items-center rounded-md border border-blue-400/45 bg-blue-600/35 px-2 text-[10px] text-white/90">
                      Hook 0–3s
                    </div>
                    <div className="flex h-6 w-3/5 items-center rounded-md border border-white/10 bg-white/[0.06] px-2 text-[10px] text-white/65">
                      Motion Callouts
                    </div>
                  </div>
                  <div className="flex gap-1.5">
                    <div className="h-5 w-1/3 rounded-md border border-white/[0.06] bg-white/[0.04]" />
                    <div className="flex h-5 w-2/3 items-center rounded-md border border-sky-400/35 bg-sky-500/25 px-2 text-[10px] text-blue-200">
                      SFX &amp; Color Grade
                    </div>
                  </div>
                </div>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">High-Retention Video Editing</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Precision pacing, custom motion graphics, and sound design built to maximize
                  watch time across Reels, TikTok, and YouTube.
                </p>
              </div>
            </SpotlightCard>

            {/* Card 3: Omnichannel growth */}
            <SpotlightCard className="p-6" delay={0.16}>
              <div className="mb-6 rounded-2xl border border-white/[0.06] bg-[#060a12] p-5">
                <div className="mb-3 flex items-center justify-between text-xs text-white/55">
                  <span>Live Campaign ROAS</span>
                  <span className="font-medium text-emerald-400">+248% YoY</span>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-3">
                    <div className="text-[11px] text-white/50">Organic SEO</div>
                    <div className="mt-1 text-lg font-semibold text-white">48.2K</div>
                  </div>
                  <div className="rounded-xl border border-blue-500/35 bg-blue-500/10 p-3">
                    <div className="text-[11px] text-blue-200/85">Paid ROAS</div>
                    <div className="mt-1 text-lg font-semibold text-white">4.8x</div>
                  </div>
                </div>
                {/* Trend line draws itself when scrolled into view */}
                <svg
                  aria-hidden="true"
                  viewBox="0 0 130 40"
                  className="mt-3 h-10 w-full"
                  preserveAspectRatio="none"
                >
                  <motion.path
                    d="M2 34 L22 29 L42 31 L62 20 L82 22 L102 10 L128 4"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    vectorEffect="non-scaling-stroke"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, amount: 0.6 }}
                    transition={{ duration: 1.4, ease: 'easeOut', delay: 0.3 }}
                  />
                </svg>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Full-Funnel SEO &amp; Marketing</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">
                  Technical SEO paired with targeted paid media so every click lands on a fast,
                  conversion-tested page.
                </p>
              </div>
            </SpotlightCard>
          </div>

          {/* Feature chips */}
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { Icon: Clock, label: 'Weekly Live Demos' },
              { Icon: ShieldCheck, label: '100% IP Ownership' },
              { Icon: BarChart3, label: 'Real-Time Analytics' },
              { Icon: Zap, label: '48h Video Turnaround' },
            ].map(({ Icon, label }, idx) => (
              <motion.li
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                whileHover={{ y: -3 }}
                className="flex items-center justify-center gap-2.5 rounded-2xl border border-white/[0.07] bg-[#0d0d0f] px-4 py-3.5 text-xs font-medium text-white/75 transition-colors hover:border-blue-400/45"
              >
                <Icon className="h-4 w-4 text-[#60a5fa]" aria-hidden="true" />
                {label}
              </motion.li>
            ))}
          </ul>
        </div>
      </section>
    </MotionConfig>
  );
}