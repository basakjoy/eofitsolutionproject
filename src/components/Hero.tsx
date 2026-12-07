import { useRef, type MouseEvent } from 'react';
import { ArrowRight, Sparkles, Play } from 'lucide-react';
import {
  motion,
  MotionConfig,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Easing,
  type TargetAndTransition,
  type Transition,
  type Variants,
} from 'framer-motion';
import { SectionBackground } from './MotionPrimitives';

interface HeroProps {
  onOpenModal: (preselectedService?: string) => void;
}

const HERO_SERVICES = [
  { label: 'Web Development', service: 'Web Development' },
  { label: 'App Development', service: 'App Development' },
  { label: 'Video Editing', service: 'Video Editing' },
  { label: 'Technical SEO', service: 'Technical & Growth SEO' },
  { label: 'Digital Marketing', service: 'Digital Marketing' },
] as const;

const EASE_OUT: [number, number, number, number] = [0.22, 1, 0.36, 1];

/* ---------- Variants ---------- */

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_OUT } },
};

const headline: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

/* Words rise out of a clipped line. */
const word: Variants = {
  hidden: { y: '115%', rotate: 3, opacity: 0 },
  show: {
    y: '0%',
    rotate: 0,
    opacity: 1,
    transition: { duration: 0.75, ease: EASE_OUT },
  },
};

const pillList: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE_OUT, staggerChildren: 0.07, delayChildren: 0.1 },
  },
};

const pill: Variants = {
  hidden: { opacity: 0, y: 14, scale: 0.9 },
  show: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { type: 'spring', stiffness: 260, damping: 18 },
  },
};

/* ---------- Headline helper ---------- */

const SHIMMER_GRADIENT =
  'linear-gradient(100deg, #1d4ed8 0%, #2563eb 30%, #60a5fa 50%, #2563eb 70%, #1d4ed8 100%)';

function HeadlineWords({
  text,
  shimmer = false,
  animateLoop,
}: {
  text: string;
  shimmer?: boolean;
  animateLoop: boolean;
}) {
  const words = text.split(' ');
  return (
    <>
      {words.map((w, i) => (
        <span key={`${w}-${i}`}>
          <span className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom">
            <motion.span variants={word} className="inline-block will-change-transform">
              {shimmer ? (
                <motion.span
                  className="inline-block bg-clip-text text-transparent"
                  style={{
                    backgroundImage: SHIMMER_GRADIENT,
                    backgroundSize: '200% 100%',
                    backgroundPosition: '100% 50%',
                  }}
                  {...(animateLoop
                    ? {
                        animate: { backgroundPosition: ['100% 50%', '0% 50%'] },
                        transition: {
                          duration: 5,
                          repeat: Infinity,
                          repeatType: 'reverse' as const,
                          ease: 'easeInOut' as const,
                          delay: 1.2 + i * 0.15,
                        },
                      }
                    : {})}
                >
                  {w}
                </motion.span>
              ) : (
                w
              )}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </>
  );
}

/* ---------- Component ---------- */

export function Hero({ onOpenModal }: HeroProps) {
  const reduceMotion = !!useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  /* Mouse parallax (normalised -0.5 … 0.5, smoothed with a spring) */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 55, damping: 18, mass: 0.6 });
  const sy = useSpring(my, { stiffness: 55, damping: 18, mass: 0.6 });

  const orbAX = useTransform(sx, [-0.5, 0.5], [-40, 40]);
  const orbAY = useTransform(sy, [-0.5, 0.5], [-24, 24]);
  const orbBX = useTransform(sx, [-0.5, 0.5], [30, -30]);
  const orbBY = useTransform(sy, [-0.5, 0.5], [18, -18]);
  const arcX = useTransform(sx, [-0.5, 0.5], [-14, 14]);
  const dotsX = useTransform(sx, [-0.5, 0.5], [8, -8]);
  const dotsY = useTransform(sy, [-0.5, 0.5], [6, -6]);

  /* Scroll parallax: content drifts up and fades as the hero leaves the viewport */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const contentY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : -70]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const bgY = useTransform(scrollYProgress, [0, 1], [0, reduceMotion ? 0 : 90]);

  const handleMouseMove = (e: MouseEvent<HTMLElement>) => {
    if (reduceMotion) return;
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  /* Looping animations are skipped entirely when the user prefers reduced motion. */
  const loop = (
    animate: TargetAndTransition,
    duration: number,
    ease: Easing = 'easeInOut',
    extra: Partial<Transition> = {},
  ): { animate?: TargetAndTransition; transition?: Transition } =>
    reduceMotion
      ? {}
      : { animate, transition: { duration, repeat: Infinity, ease, ...extra } };

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        aria-labelledby="hero-heading"
        className="relative overflow-hidden pt-32 pb-28 md:pt-44 md:pb-40"
      >
        <motion.div style={{ y: bgY }} className="absolute inset-0" aria-hidden="true">
          <SectionBackground
            src="/backgrounds/intro-background.jpg"
            opacityClass="opacity-90"
            overlayClassName="bg-white/35"
            edgeFadeClassName="bg-gradient-to-b from-white/55 via-white/10 to-white/55"
          />
        </motion.div>

        {/* Decorative layers: hidden from assistive tech */}
        <div aria-hidden="true">
          {/* Drifting dot grid (static mask wrapper, transform-driven child) */}
          <motion.div
            style={{ x: dotsX, y: dotsY }}
            className="pointer-events-none absolute inset-0"
          >
            <div
              className="absolute inset-0 overflow-hidden opacity-[0.18]"
              style={{
                maskImage:
                  'radial-gradient(ellipse 70% 60% at 50% 35%, black 20%, transparent 100%)',
                WebkitMaskImage:
                  'radial-gradient(ellipse 70% 60% at 50% 35%, black 20%, transparent 100%)',
              }}
            >
              <motion.div
                initial={{ x: 0, y: 0 }}
                {...loop({ x: 32, y: 32 }, 16, 'linear')}
                className="absolute -inset-8 will-change-transform"
                style={{
                  backgroundImage: 'radial-gradient(rgba(96,165,250,0.3) 1px, transparent 1px)',
                  backgroundSize: '32px 32px',
                }}
              />
            </div>
          </motion.div>

          {/* Floating light orbs (mouse parallax outside, slow drift inside) */}
          <motion.div
            style={{ x: orbAX, y: orbAY }}
            className="pointer-events-none absolute left-[8%] top-[18%]"
          >
            <motion.div
              {...loop({ x: [0, 30, -10, 0], y: [0, -26, 14, 0], scale: [1, 1.15, 0.95, 1] }, 18)}
              className="h-56 w-56 rounded-full bg-blue-500/20 blur-[90px] md:h-80 md:w-80"
            />
          </motion.div>
          <motion.div
            style={{ x: orbBX, y: orbBY }}
            className="pointer-events-none absolute right-[6%] top-[30%]"
          >
            <motion.div
              {...loop({ x: [0, -34, 12, 0], y: [0, 22, -18, 0], scale: [1, 0.9, 1.12, 1] }, 22)}
              className="h-48 w-48 rounded-full bg-sky-400/15 blur-[80px] md:h-72 md:w-72"
            />
          </motion.div>

          {/* Radiating horizon rings */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.4 }}
              {...loop({ opacity: [0, 0.45, 0], scale: [0.4, 1.35] }, 6.6, 'easeOut', {
                delay: i * 2.2,
              })}
              className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto h-[300px] w-[900px] max-w-[110%] origin-bottom rounded-[50%] border border-blue-400/25"
            />
          ))}

          {/* Breathing horizon arc (parallax outside, breathing inside) */}
          <motion.div
            style={{ x: arcX }}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[340px]"
          >
            <motion.div
              {...loop({ opacity: [0.75, 1, 0.75], scale: [1, 1.04, 1] }, 7)}
              className="h-full w-full hero-arc-glow"
            />
          </motion.div>
          <div className="pointer-events-none absolute inset-x-0 -bottom-16 mx-auto h-44 max-w-4xl hero-horizon-line" />
          <motion.div
            {...loop({ opacity: [0.4, 0.9, 0.4] }, 4)}
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-blue-400/70 to-transparent"
          />
        </div>

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          style={{ y: contentY, opacity: contentOpacity }}
          className="relative mx-auto max-w-[1200px] px-6 text-center"
        >
          {/* Eyebrow pill */}
          <motion.div variants={fadeUp} className="mb-7 flex justify-center">
            <span className="eyebrow-pill">
              <span className="relative inline-flex" aria-hidden="true">
                {/* soft ping behind the sparkle */}
                {!reduceMotion && (
                  <motion.span
                    animate={{ scale: [1, 2.4], opacity: [0.5, 0] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-0 rounded-full bg-[#60a5fa]/40"
                  />
                )}
                <motion.span
                  {...loop({ rotate: [0, 15, -15, 0], scale: [1, 1.15, 1] }, 4)}
                  className="relative inline-flex"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[#60a5fa]" />
                </motion.span>
              </span>
              Step Into The EOF World
            </span>
          </motion.div>

          {/* H1: word-by-word rise, then a slow light sweep across the accent line */}
          <motion.h1
            id="hero-heading"
            variants={headline}
            className="mx-auto max-w-4xl text-balance text-4xl font-semibold tracking-[-0.025em] text-white sm:text-5xl md:text-[66px] md:leading-[1.06]"
          >
            <HeadlineWords text="Digital Excellence," animateLoop={!reduceMotion} />{' '}
            <HeadlineWords text="Built From Every Angle" shimmer animateLoop={!reduceMotion} />
          </motion.h1>

          {/* Subtext */}
          <motion.p
            variants={fadeUp}
            className="mx-auto mt-6 max-w-2xl text-pretty text-base leading-relaxed text-white/70 md:text-lg"
          >
            <span className="font-semibold text-white">EOF IT Solution</span> unites
            high-converting{' '}
            <span className="font-medium text-white/90">Web &amp; App Development</span>,
            scroll-stopping{' '}
            <span className="font-medium text-white/90">Video Editing</span>, and
            data-driven{' '}
            <span className="font-medium text-white/90">SEO &amp; Digital Marketing</span>{' '}
            to scale ambitious brands.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeUp}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <motion.button
              type="button"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              onClick={() => onOpenModal()}
              className="btn-primary group relative inline-flex cursor-pointer items-center gap-2 overflow-hidden px-7 py-3.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              {/* periodic light sweep */}
              {!reduceMotion && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: '-130%' }}
                  animate={{ x: '230%' }}
                  transition={{
                    duration: 1.1,
                    ease: 'easeInOut',
                    repeat: Infinity,
                    repeatDelay: 3.2,
                    delay: 1.6,
                  }}
                  className="pointer-events-none absolute inset-y-0 left-0 w-1/3 -skew-x-12 bg-gradient-to-r from-transparent via-white/35 to-transparent"
                />
              )}
              <span className="relative">Start a Project</span>
              <ArrowRight
                className="relative h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </motion.button>
            <motion.a
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              href="#services"
              className="btn-secondary group inline-flex items-center gap-2 px-7 py-3.5 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <Play
                className="h-3.5 w-3.5 fill-[#60a5fa] text-[#60a5fa] transition-transform duration-300 group-hover:scale-125"
                aria-hidden="true"
              />
              Explore Services
            </motion.a>
          </motion.div>

          {/* Service quick-start pills: spring in, then bob gently out of phase */}
          <motion.ul
            variants={pillList}
            aria-label="Start a project by service"
            className="mt-14 flex flex-wrap items-center justify-center gap-2.5 text-xs text-white/70"
          >
            {HERO_SERVICES.map((item, idx) => (
              <motion.li key={item.label} variants={pill}>
                <motion.div
                  {...loop({ y: [0, -4, 0] }, 3.6 + (idx % 3) * 0.5, 'easeInOut', {
                    delay: 1.4 + idx * 0.35,
                  })}
                >
                  <motion.button
                    type="button"
                    whileHover={{ y: -3, scale: 1.06 }}
                    whileTap={{ scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 18 }}
                    onClick={() => onOpenModal(item.service)}
                    className="cursor-pointer rounded-full border border-white/[0.08] bg-white/[0.03] px-3.5 py-1.5 backdrop-blur-md transition-colors hover:border-blue-400/60 hover:bg-blue-400/10 hover:text-white focus-visible:border-blue-400/60 focus-visible:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    {item.label}
                  </motion.button>
                </motion.div>
              </motion.li>
            ))}
          </motion.ul>
        </motion.div>

        {/* Scroll cue */}
        <motion.a
          href="#services"
          aria-label="Scroll to services"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 0.8 }}
          className="absolute inset-x-0 bottom-8 mx-auto hidden h-10 w-6 items-start justify-center rounded-full border border-white/20 pt-2 md:flex"
        >
          <motion.span
            aria-hidden="true"
            {...loop({ y: [0, 14, 0], opacity: [1, 0.2, 1] }, 1.8)}
            className="block h-1.5 w-1 rounded-full bg-[#60a5fa]"
          />
        </motion.a>
      </section>
    </MotionConfig>
  );
}