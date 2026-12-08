import { useEffect, useRef, useState, type FocusEvent } from 'react';
import { ArrowUpRight, Code2, Sparkles } from 'lucide-react';
import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type AnimationPlaybackControls,
  type MotionValue,
} from 'framer-motion';

interface HeroProps {
  onOpenModal: (preselectedService?: string) => void;
}

const EASE = [0.22, 1, 0.36, 1] as const;

const SANS = "'Inter Tight', 'Inter', system-ui, sans-serif";
const MONO = "'IBM Plex Mono', ui-monospace, Menlo, Consolas, monospace";

const HERO_SERVICES = [
  {
    label: 'Web Development',
    service: 'Web Development',
    description: 'Fast, accessible sites built to convert.',
    image: '/services/web-development.jpg',
  },
  {
    label: 'App Development',
    service: 'App Development',
    description: 'Mobile and web apps people keep using.',
    image: '/services/app-development.jpg',
  },
  {
    label: 'Video Editing',
    service: 'Video Editing',
    description: 'Cuts that hold attention to the end.',
    image: '/services/video-editing.jpg',
  },
  {
    label: 'Technical SEO',
    service: 'Technical & Growth SEO',
    description: 'Search visibility on a sound foundation.',
    image: '/services/seo.jpg',
  },
  {
    label: 'Digital Marketing',
    service: 'Digital Marketing',
    description: 'Campaigns tied to measurable results.',
    image: '/services/digital-marketing.jpg',
  },
  {
    label: 'UI/UX Design',
    service: 'UI/UX & Brand Systems',
    description: 'Interfaces and brand systems built to stand out.',
    image: '/services/brand-systems.jpg',
  },
] as const;

const ORBIT_ITEMS = HERO_SERVICES.flatMap((item) => [item, item]);
const ORBIT_ANGLES = [-90, -60, -30, 0, 30, 60, 115, 145, 180, 215, 245, 280];

type HeroService = (typeof HERO_SERVICES)[number];

interface OrbitCardProps {
  item: HeroService;
  angle: number;
  phase: MotionValue<number>;
  interactive: boolean;
  reduceMotion: boolean;
  onSelect: HeroProps['onOpenModal'];
}

function OrbitCard({
  item,
  angle,
  phase,
  interactive,
  reduceMotion,
  onSelect,
}: OrbitCardProps) {
  const radians = useTransform(
    phase,
    (offset) => ((angle + offset) * Math.PI) / 180,
  );
  const left = useTransform(
    radians,
    (value) => `${50 + Math.cos(value) * 43}%`,
  );
  const top = useTransform(
    radians,
    (value) => `${50 + Math.sin(value) * 43}%`,
  );
  const tilt = Math.max(-22, Math.min(22, (angle + 90) * 0.16));

  return (
    <motion.div
      aria-hidden={!interactive}
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
      style={{ left, top }}
    >
      {interactive ? (
        <motion.button
          type="button"
          aria-label={`Learn about ${item.service}`}
          onClick={() => onSelect(item.service)}
          whileHover={reduceMotion ? undefined : { scale: 1.08, y: -4 }}
          whileTap={{ scale: 0.95 }}
          style={{ rotate: `${tilt}deg` }}
          className="pointer-events-auto group relative h-[84px] w-[84px] cursor-pointer overflow-hidden rounded-[24px] border border-white/15 bg-[#111623] p-1.5 shadow-[0_12px_36px_rgba(0,0,0,0.5)] transition-[border-color,box-shadow] hover:border-blue-300/70 hover:shadow-[0_0_30px_rgba(64,126,255,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 xl:h-[100px] xl:w-[100px]"
        >
          <span className="block h-full w-full overflow-hidden rounded-[18px]">
            <img
              src={item.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover brightness-[0.78] transition duration-300 group-hover:brightness-100"
            />
            <span
              aria-hidden="true"
              className="absolute inset-1.5 rounded-[18px] bg-gradient-to-br from-transparent via-transparent to-[#070711]/45"
            />
          </span>
        </motion.button>
      ) : (
        <div
          className="relative h-[72px] w-[72px] overflow-hidden rounded-[22px] border border-white/10 bg-[#111623] p-1.5 opacity-70 shadow-[0_12px_32px_rgba(0,0,0,0.45)] xl:h-[88px] xl:w-[88px]"
          style={{ rotate: `${tilt}deg` }}
        >
          <span className="block h-full w-full overflow-hidden rounded-[16px]">
            <img
              src={item.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover brightness-[0.62]"
            />
          </span>
        </div>
      )}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* Terminal code + typing engine                                       */
/* ------------------------------------------------------------------ */

type Token = readonly [className: string, text: string];

const KW = 'text-[#8fa6ff]';
const ID = 'text-[#d6e2ff]';
const KEY = 'text-[#7fa8e8]';
const STR = 'text-[#f2d9a0]';
const PUNCT = 'text-[#a9b4cc]';
const FN = 'text-[#f4e3a1]';
const NOTE = 'text-[#a58bd8]';

const CODE_LINES: readonly (readonly Token[])[] = [
  [[NOTE, '// EOF IT Solution']],
  [[KW, 'const'], [ID, ' eofStudio = '], [PUNCT, '{']],
  [[KEY, '  strategy'], [PUNCT, ': '], [STR, "'built around you'"], [PUNCT, ',']],
  [[KEY, '  services'], [PUNCT, ': [']],
  [[STR, "    'web & apps'"], [PUNCT, ',']],
  [[STR, "    'creative'"], [PUNCT, ',']],
  [[STR, "    'SEO & growth'"], [PUNCT, ',']],
  [[PUNCT, '  ],']],
  [
    [KEY, '  mission'],
    [PUNCT, ': ('],
    [ID, 'brand'],
    [PUNCT, ') '],
    [KW, '=>'],
    [ID, ' brand'],
    [PUNCT, '.'],
    [FN, 'grow'],
    [PUNCT, '(),'],
  ],
  [[PUNCT, '};']],
  [],
  [[KW, 'export default'], [ID, ' eofStudio'], [PUNCT, ';']],
];

const CODE_LABEL =
  'Code sample: an object describing EOF Studio with a strategy built around the client, services covering web and apps, creative, and SEO and growth, and a mission to help brands grow.';

// Flatten once so the typing loop only deals with a single character counter.
const FLAT_CHARS = CODE_LINES.flatMap((tokens) =>
  tokens.flatMap(([, text]) => text.split('')),
);
const TOTAL = FLAT_CHARS.length;

const LINE_BOUNDS = CODE_LINES.reduce<{ start: number; end: number }[]>(
  (acc, tokens) => {
    const start = acc.length ? acc[acc.length - 1].end : 0;
    const length = tokens.reduce((n, [, text]) => n + text.length, 0);
    acc.push({ start, end: start + length });
    return acc;
  },
  [],
);
const LINE_START_SET = new Set(LINE_BOUNDS.map((b) => b.start));
const LINE_END_SET = new Set(LINE_BOUNDS.map((b) => b.end));

/**
 * Types the code one character at a time with a human rhythm:
 * slightly uneven keystrokes, a beat after commas/colons, a pause at the
 * end of each line, and indentation that appears instantly.
 */
function useTypewriter(active: boolean, instant: boolean) {
  const [typed, setTyped] = useState(0);

  useEffect(() => {
    if (!active || instant) return;

    let count = 0;
    let timer: ReturnType<typeof setTimeout>;

    const step = () => {
      let next = count + 1;

      // New line: drop the indentation in instantly, like an editor would.
      if (LINE_START_SET.has(next)) {
        while (next < TOTAL && FLAT_CHARS[next] === ' ') next++;
      }

      const justTyped = FLAT_CHARS[count];
      count = next;
      setTyped(next);
      if (next >= TOTAL) return;

      let delay = 22 + ((next * 7) % 5) * 8; // 22–54ms, deterministic jitter
      if (justTyped === ',' || justTyped === ':') delay += 50;
      if (LINE_END_SET.has(next)) delay += 200;
      timer = setTimeout(step, delay);
    };

    timer = setTimeout(step, 650);
    return () => clearTimeout(timer);
  }, [active, instant]);

  const shown = instant ? TOTAL : typed;
  return { typed: shown, done: shown >= TOTAL };
}

function Caret({ blink }: { blink: boolean }) {
  return (
    <span
      aria-hidden="true"
      className="relative inline-block h-[1.1em] w-0 align-text-bottom"
    >
      <motion.span
        className="absolute inset-y-0 left-px block w-[2px] bg-[#a9c6ff]"
        animate={blink ? { opacity: [1, 1, 0, 0] } : { opacity: 1 }}
        transition={
          blink
            ? {
                duration: 1.1,
                times: [0, 0.5, 0.51, 1],
                repeat: Infinity,
                ease: 'linear',
              }
            : { duration: 0 }
        }
      />
    </span>
  );
}

/** Tilted navy app tile that sits inline in the headline. */
function CodeTile() {
  return (
    <span
      aria-hidden="true"
      className="mx-[0.04em] inline-flex h-[0.9em] w-[0.98em] -rotate-6 items-center justify-center rounded-[22%] border border-[#3d6fd1]/60 bg-gradient-to-br from-[#173a78] via-[#0d2550] to-[#081634] align-[-0.12em] shadow-[0_0_28px_rgba(40,100,230,0.35),inset_0_1px_0_rgba(160,195,255,0.35),0_5px_0_#061029]"
    >
      <Code2 className="h-[50%] w-[50%] text-[#b5ceff]" strokeWidth={2.2} />
    </span>
  );
}

/**
 * "solutions" drawn as a pixel serif. It is a fixed SVG shape, so it needs no
 * extra font. If you change the word, this path has to be regenerated.
 */
const PIXEL_WORD_PATH =
  'M26 0h4v1h-4zM57 0h2v1h-2zM28 1h2v1h-2zM56 1h3v1h-3zM28 2h2v1h-2zM57 2h2v1h-2zM28 3h2v1h-2zM50 3h1v1h-1zM28 4h2v1h-2zM50 4h1v1h-1zM28 5h2v1h-2zM49 5h2v1h-2zM3 6h6v1h-6zM15 6h6v1h-6zM28 6h2v1h-2zM33 6h4v1h-4zM41 6h4v1h-4zM47 6h7v1h-7zM55 6h4v1h-4zM66 6h6v1h-6zM77 6h3v1h-3zM82 6h5v1h-5zM93 6h6v1h-6zM2 7h2v1h-2zM8 7h1v1h-1zM14 7h2v1h-2zM20 7h2v1h-2zM28 7h2v1h-2zM35 7h2v1h-2zM43 7h2v1h-2zM49 7h2v1h-2zM57 7h2v1h-2zM65 7h2v1h-2zM71 7h2v1h-2zM78 7h4v1h-4zM85 7h3v1h-3zM92 7h2v1h-2zM98 7h1v1h-1zM1 8h2v1h-2zM8 8h1v1h-1zM13 8h2v1h-2zM21 8h2v1h-2zM28 8h2v1h-2zM35 8h2v1h-2zM43 8h2v1h-2zM49 8h2v1h-2zM57 8h2v1h-2zM64 8h2v1h-2zM72 8h2v1h-2zM78 8h2v1h-2zM86 8h2v1h-2zM91 8h2v1h-2zM98 8h1v1h-1zM1 9h2v1h-2zM12 9h3v1h-3zM21 9h3v1h-3zM28 9h2v1h-2zM35 9h2v1h-2zM43 9h2v1h-2zM49 9h2v1h-2zM57 9h2v1h-2zM63 9h3v1h-3zM72 9h3v1h-3zM78 9h2v1h-2zM86 9h2v1h-2zM91 9h2v1h-2zM1 10h3v1h-3zM12 10h3v1h-3zM21 10h3v1h-3zM28 10h2v1h-2zM35 10h2v1h-2zM43 10h2v1h-2zM49 10h2v1h-2zM57 10h2v1h-2zM63 10h3v1h-3zM72 10h3v1h-3zM78 10h2v1h-2zM86 10h2v1h-2zM91 10h3v1h-3zM2 11h4v1h-4zM12 11h3v1h-3zM21 11h3v1h-3zM28 11h2v1h-2zM35 11h2v1h-2zM43 11h2v1h-2zM49 11h2v1h-2zM57 11h2v1h-2zM63 11h3v1h-3zM72 11h3v1h-3zM78 11h2v1h-2zM86 11h2v1h-2zM92 11h4v1h-4zM3 12h6v1h-6zM12 12h3v1h-3zM21 12h3v1h-3zM28 12h2v1h-2zM35 12h2v1h-2zM43 12h2v1h-2zM49 12h2v1h-2zM57 12h2v1h-2zM63 12h3v1h-3zM72 12h3v1h-3zM78 12h2v1h-2zM86 12h2v1h-2zM93 12h6v1h-6zM6 13h4v1h-4zM12 13h3v1h-3zM21 13h3v1h-3zM28 13h2v1h-2zM35 13h2v1h-2zM43 13h2v1h-2zM49 13h2v1h-2zM57 13h2v1h-2zM63 13h3v1h-3zM72 13h3v1h-3zM78 13h2v1h-2zM86 13h2v1h-2zM96 13h4v1h-4zM7 14h3v1h-3zM12 14h3v1h-3zM21 14h3v1h-3zM28 14h2v1h-2zM35 14h2v1h-2zM43 14h2v1h-2zM49 14h2v1h-2zM57 14h2v1h-2zM63 14h3v1h-3zM72 14h3v1h-3zM78 14h2v1h-2zM86 14h2v1h-2zM97 14h3v1h-3zM1 15h1v1h-1zM8 15h2v1h-2zM12 15h3v1h-3zM21 15h2v1h-2zM28 15h2v1h-2zM35 15h2v1h-2zM43 15h2v1h-2zM49 15h2v1h-2zM57 15h2v1h-2zM63 15h3v1h-3zM72 15h2v1h-2zM78 15h2v1h-2zM86 15h2v1h-2zM91 15h1v1h-1zM98 15h2v1h-2zM1 16h1v1h-1zM8 16h2v1h-2zM13 16h2v1h-2zM21 16h2v1h-2zM28 16h2v1h-2zM35 16h2v1h-2zM43 16h2v1h-2zM49 16h2v1h-2zM57 16h2v1h-2zM64 16h2v1h-2zM72 16h2v1h-2zM78 16h2v1h-2zM86 16h2v1h-2zM91 16h1v1h-1zM98 16h2v1h-2zM1 17h2v1h-2zM7 17h2v1h-2zM14 17h2v1h-2zM20 17h2v1h-2zM28 17h2v1h-2zM35 17h3v1h-3zM42 17h3v1h-3zM49 17h3v1h-3zM57 17h2v1h-2zM65 17h2v1h-2zM71 17h2v1h-2zM78 17h2v1h-2zM86 17h2v1h-2zM91 17h2v1h-2zM97 17h2v1h-2zM2 18h6v1h-6zM15 18h6v1h-6zM26 18h6v1h-6zM36 18h6v1h-6zM43 18h4v1h-4zM50 18h4v1h-4zM55 18h6v1h-6zM66 18h6v1h-6zM77 18h5v1h-5zM84 18h6v1h-6zM92 18h6v1h-6z';

function PixelWord() {
  return (
    <span className="inline-block">
      <span className="sr-only">solutions</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 101 19"
        shapeRendering="crispEdges"
        className="inline-block h-[0.74em] w-[3.934em] fill-[#bcd2ff] align-baseline"
      >
        <path d={PIXEL_WORD_PATH} />
      </svg>
    </span>
  );
}

// Halftone dots that fade in toward the lower half of the section.
const DOT_FIELD = {
  backgroundImage:
    'radial-gradient(rgba(100,155,255,0.8) 1.2px, transparent 1.7px)',
  backgroundSize: '10px 10px',
  maskImage:
    'linear-gradient(to bottom, transparent 18%, rgba(0,0,0,0.35) 45%, #000 100%)',
  WebkitMaskImage:
    'linear-gradient(to bottom, transparent 18%, rgba(0,0,0,0.35) 45%, #000 100%)',
} as const;

// The planet-like dome whose lit crown peeks out above the window.
const DOME = {
  background:
    'radial-gradient(ellipse 20% 11% at 50% 0%, #d4fdff 0%, #c2f6ff 45%, rgba(110,170,255,0.75) 70%, transparent 100%), radial-gradient(ellipse 48% 30% at 50% 0%, rgba(48,112,230,0.75), transparent 100%), #030a1c',
  boxShadow:
    '0 -1px 0 rgba(150,200,255,0.25), 0 0 90px rgba(30,90,210,0.35)',
} as const;

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 focus-visible:ring-offset-2 focus-visible:ring-offset-[#020611]';

const pill =
  'inline-flex min-h-9 cursor-pointer items-center rounded-full px-5 text-[12px] font-semibold uppercase tracking-[0.04em] text-white transition-colors';

/* ------------------------------------------------------------------ */
/* Hero                                                                */
/* ------------------------------------------------------------------ */

export function Hero({ onOpenModal }: HeroProps) {
  const reduceMotion = useReducedMotion();
  const orbitPhase = useMotionValue(0);
  const orbitAnimation = useRef<AnimationPlaybackControls | null>(null);

  useEffect(() => {
    if (reduceMotion) return;
    const controls = animate(orbitPhase, 360, {
      duration: 160,
      repeat: Infinity,
      ease: 'linear',
    });
    orbitAnimation.current = controls;
    return () => {
      controls.stop();
      orbitAnimation.current = null;
    };
  }, [orbitPhase, reduceMotion]);

  const codeRef = useRef<HTMLPreElement>(null);
  const inView = useInView(codeRef, { once: true, amount: 0.5 });
  const { typed, done } = useTypewriter(inView, !!reduceMotion);
  const typing = typed > 0 && !done;
  const blink = !typing && !reduceMotion;

  return (
    <section
      aria-labelledby="hero-heading"
      style={{ fontFamily: SANS }}
      className="hero-dark relative isolate overflow-hidden bg-[#020611] px-4 pt-16 text-white sm:px-6 sm:pt-20 md:pt-24"
    >
      {/* Fonts. Move these to your layout / next/font if you prefer. */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Inter+Tight:wght@400;500;600&display=swap"
      />

      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_bottom,#020611_0%,#030a1d_28%,#0a2258_62%,#071a45_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={DOT_FIELD}
      />

      <div className="mx-auto max-w-[1380px]">
        <div className="relative flex min-h-[470px] items-center justify-center sm:min-h-[500px] lg:min-h-[640px]">
          {/* Orbiting service previews */}
          <div
            role="group"
            aria-label="Featured service images"
            onPointerEnter={() => orbitAnimation.current?.pause()}
            onPointerLeave={(event) => {
              if (!event.currentTarget.matches(':focus-within')) {
                orbitAnimation.current?.play();
              }
            }}
            onFocus={() => orbitAnimation.current?.pause()}
            onBlur={(event: FocusEvent<HTMLDivElement>) => {
              const nextTarget = event.relatedTarget;
              if (
                (!(nextTarget instanceof Node) ||
                  !event.currentTarget.contains(nextTarget)) &&
                !event.currentTarget.matches(':hover')
              ) {
                orbitAnimation.current?.play();
              }
            }}
            className="absolute inset-0 hidden lg:block"
          >
            {ORBIT_ITEMS.map((item, index) => {
              const angle = ORBIT_ANGLES[index];
              const isInteractive = index % 2 === 0;

              return (
                <OrbitCard
                  key={`${item.service}-${index}`}
                  item={item}
                  angle={angle}
                  phase={orbitPhase}
                  interactive={isInteractive}
                  reduceMotion={!!reduceMotion}
                  onSelect={onOpenModal}
                />
              );
            })}
          </div>

          {/* Intro */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="relative z-10 mx-auto max-w-4xl px-2 text-center"
          >
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-300/[0.07] px-4 py-2 text-[11px] font-medium text-[#d9c8ff] shadow-[0_0_24px_rgba(127,75,255,0.12)]">
              <Sparkles className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
              Features
            </span>
            <h1
              id="hero-heading"
              className="text-balance text-[clamp(2.15rem,6vw,4.5rem)] font-medium leading-[1.04] tracking-[-0.035em] text-[#bcd2ff]"
            >
              Digital <CodeTile /> <PixelWord />
              <br />
              built to move you forward
            </h1>

            <p className="mx-auto mt-5 max-w-[30rem] text-pretty text-[15px] leading-7 text-[#c3cbdc] sm:text-base">
              Less friction. More momentum. EOF IT Solution builds the digital
              experiences that help ambitious brands grow.
            </p>

            <div
              style={{ fontFamily: MONO }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <button
                type="button"
                onClick={() => onOpenModal()}
                className={`${pill} bg-[#2569ff] hover:bg-[#3d7bff] ${focusRing}`}
              >
                Start a project
              </button>
              <a
                href="#services"
                className={`${pill} border border-white/80 hover:bg-white/10 ${focusRing}`}
              >
                Explore services
              </a>
            </div>
          </motion.div>
        </div>

        <div
          role="group"
          aria-label="Browse featured services"
          className="no-scrollbar -mx-4 mt-2 flex gap-3 overflow-x-auto px-4 pb-3 sm:-mx-6 sm:px-6 lg:hidden"
        >
          {HERO_SERVICES.map((item) => (
            <button
              key={item.service}
              type="button"
              aria-label={`Learn about ${item.service}`}
              onClick={() => onOpenModal(item.service)}
              className="group relative h-24 w-24 shrink-0 cursor-pointer snap-center overflow-hidden rounded-[22px] border border-white/15 bg-[#111623] p-1.5 shadow-[0_10px_28px_rgba(0,0,0,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
            >
              <img
                src={item.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full rounded-[16px] object-cover brightness-75 transition group-hover:brightness-100"
              />
              <span className="absolute inset-1.5 rounded-[16px] bg-gradient-to-t from-[#070711]/85 via-transparent to-transparent" />
              <span className="absolute inset-x-2 bottom-2 text-left text-[10px] font-medium leading-tight text-white">
                {item.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Window: sits flush with the bottom of the section, like the reference */}
      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: reduceMotion ? 0 : 0.2, ease: EASE }}
        className="relative mx-auto mt-20 max-w-[1036px] md:mt-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-9 left-1/2 -z-10 aspect-square w-[132%] -translate-x-1/2 rounded-full"
          style={DOME}
        />

        <div
          style={{ fontFamily: MONO }}
          className="relative overflow-hidden rounded-t-[28px] border border-b-0 border-[#9dbcff]/30 bg-[#04102a]/55 shadow-[0_0_70px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(200,220,255,0.25)] backdrop-blur-2xl"
        >
          {/* Soft out-of-focus light inside the glass */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute left-[18%] top-2 h-28 w-80 rounded-full bg-[#3b78e0]/55 blur-3xl" />
            <div className="absolute -right-10 top-6 h-40 w-72 rounded-full bg-[#8fb8ff]/65 blur-3xl" />
            <div className="absolute left-[38%] top-40 h-32 w-64 rounded-full bg-[#173f8f]/40 blur-3xl" />
          </div>

          {/* Title bar */}
          <div
            aria-hidden="true"
            className="relative mx-3 mt-3 flex h-12 items-center gap-2 rounded-full border border-[#9dbcff]/25 bg-[#030a1c]/60 px-5 md:mx-4 md:mt-4"
          >
            <span className="h-3.5 w-3.5 rounded-full bg-[#ff5f6d]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#ffd15c]" />
            <span className="h-3.5 w-3.5 rounded-full bg-[#8cf58a]" />
          </div>

          <div className="relative grid gap-3 px-3 pt-4 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:px-4">
            {/* Code */}
            <div className="overflow-hidden px-2 py-3 text-left sm:px-3 md:py-4">
              <pre
                ref={codeRef}
                role="img"
                aria-label={CODE_LABEL}
                style={{ fontFamily: MONO }}
                className="overflow-hidden text-[11px] leading-[1.75] sm:text-[14px]"
              >
                <code aria-hidden="true">
                  {CODE_LINES.map((tokens, li) => {
                    const isLastLine = li === CODE_LINES.length - 1;
                    let offset = LINE_BOUNDS[li].start;

                    return (
                      <span
                        key={li}
                        className="block min-h-[1.75em] whitespace-pre"
                      >
                        {tokens.map(([cls, text], ti) => {
                          const start = offset;
                          const end = start + text.length;
                          offset = end;

                          const visible = Math.max(
                            0,
                            Math.min(text.length, typed - start),
                          );
                          const isLastToken =
                            isLastLine && ti === tokens.length - 1;
                          const hasCaret =
                            typed >= start && (typed < end || isLastToken);

                          return (
                            <span key={ti} className={cls}>
                              {text.slice(0, visible)}
                              {hasCaret && <Caret blink={blink} />}
                              {/* Untyped text keeps its space so nothing shifts */}
                              <span className="invisible">
                                {text.slice(visible)}
                              </span>
                            </span>
                          );
                        })}
                      </span>
                    );
                  })}
                </code>
              </pre>
            </div>

            {/* Services card */}
            <div className="rounded-t-[22px] border border-b-0 border-[#9dbcff]/20 bg-[#020817]/75 px-5 pb-8 pt-6 text-left sm:px-6">
              <h2 className="text-[15px] text-[#aab3c5]">Our services</h2>

              <ul className="mt-5 space-y-5">
                {HERO_SERVICES.map(({ label, service, description }) => (
                  <li key={label}>
                    <button
                      type="button"
                      onClick={() => onOpenModal(service)}
                      className="group flex w-full cursor-pointer items-start gap-2 rounded-md text-left text-[12.5px] leading-[1.7] text-[#929bae] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-300"
                    >
                      <span className="min-w-0 flex-1">
                        <span aria-hidden="true">&gt;_ </span>
                        <span className="text-[#c5cde0] group-hover:text-white">
                          {label}:
                        </span>{' '}
                        {description}
                      </span>
                      <ArrowUpRight
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100"
                        aria-hidden="true"
                      />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}