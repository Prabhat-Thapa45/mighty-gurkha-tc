"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Barlow, Barlow_Condensed } from "next/font/google";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";

const body = Barlow({ subsets: ["latin"], weight: ["400", "600"] });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["700"] });

const EASE = [0.16, 1, 0.3, 1] as const;
const CURTAIN = [0.76, 0, 0.24, 1] as const;

// Add a success rate to `facts` only once you've confirmed the real figure.
const facts = [
  ["Intake now open", "2028 batch"],
  ["Preparing you for", "British Army and Singapore Police Gurkhas"],
  ["Training team", "5+ trainers"],
];

const ticker = [
  "British Army", "Singapore Police", "Doko carry", "Pull-ups",
  "Mock interviews", "Aptitude drills", "Leadership", "Discipline",
];

const css = `
@media (prefers-reduced-motion: no-preference) {
  .mg-marquee { animation: mg-marquee 28s linear infinite; }
  .mg-marquee:hover { animation-play-state: paused; }
  .mg-pulse { animation: mg-pulse 1.6s ease-out infinite; }
}
@keyframes mg-marquee { to { transform: translateX(-50%); } }
@keyframes mg-pulse { 0% { box-shadow: 0 0 0 0 rgba(224,85,93,.7); } 100% { box-shadow: 0 0 0 12px rgba(224,85,93,0); } }
.mg-outline { -webkit-text-stroke: 2px #f4f5f0; color: transparent; transition: color .4s, -webkit-text-stroke-color .4s; }
.mg-outline:hover { color: #b3202a; -webkit-text-stroke-color: #b3202a; }
`;

/* ---------- Intro loading screen ---------- */
function Loader({ count }: { count: number }) {
  return (
    <>
      {/* crimson edge that trails the dark curtain */}
      <motion.div
        key="edge"
        className="fixed inset-0 z-[99] bg-[#b3202a]"
        exit={{ y: "-100%", transition: { duration: 0.9, ease: CURTAIN, delay: 0.12 } }}
        aria-hidden="true"
      />
      <motion.div
        key="curtain"
        className="fixed inset-0 z-[100] flex flex-col justify-between bg-[#0c1811] p-6 text-[#f4f5f0] sm:p-10"
        exit={{ y: "-100%", transition: { duration: 0.9, ease: CURTAIN } }}
        role="status"
        aria-label="Loading"
      >
        <div className="flex items-start justify-between text-sm font-semibold uppercase tracking-[0.25em]">
          <span>Mighty Gurkha Training Centre</span>
          <span className="hidden sm:block">Preparing for selection</span>
        </div>

        <div className="flex items-end justify-between">
          <p className={`${display.className} text-[34vw] leading-[0.75] sm:text-[22vw]`}>
            {count}
            <span className="text-[#b3202a]">%</span>
          </p>
        </div>

        <div className="absolute inset-x-0 bottom-0 h-1.5 bg-white/10">
          <div className="h-full origin-left bg-[#b3202a]" style={{ transform: `scaleX(${count / 100})` }} />
        </div>
      </motion.div>
    </>
  );
}

/* ---------- Headline: each letter rises out of a mask ---------- */
function Line({ text, start, className = "" }: { text: string; start: number; className?: string }) {
  return (
    <span className="block overflow-hidden py-[0.04em]" aria-hidden="true">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className={`inline-block ${className}`}
          initial={{ y: "110%", rotate: 6 }}
          animate={start >= 0 ? { y: 0, rotate: 0 } : {}}
          transition={{ duration: 0.8, ease: EASE, delay: start + i * 0.05 }}
        >
          {ch}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const reduce = useReducedMotion();
  const [count, setCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const ready = !loading;
  const section = useRef<HTMLElement>(null);

  // counter, then lift the curtain
  useEffect(() => {
    if (reduce) {
      setLoading(false);
      return;
    }
    let raf = 0;
    let timer: ReturnType<typeof setTimeout>;
    const t0 = performance.now();
    const tick = (now: number) => {
      const t = Math.min((now - t0) / 2200, 1);
      setCount(Math.round((1 - Math.pow(1 - t, 3)) * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else timer = setTimeout(() => setLoading(false), 350);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [reduce]);

  useEffect(() => {
    document.body.style.overflow = loading ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [loading]);

  // scroll parallax
  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] });
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -70]);
  const bannerY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -50]);
  const farY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 60]);
  const midY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 30]);

  // glow that follows the cursor
  const mx = useMotionValue(600);
  const my = useMotionValue(300);
  const sx = useSpring(mx, { stiffness: 80, damping: 20 });
  const sy = useSpring(my, { stiffness: 80, damping: 20 });
  const glow = useMotionTemplate`radial-gradient(460px circle at ${sx}px ${sy}px, rgba(179,32,42,.28), transparent 70%)`;

  const go = (delay: number) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, ease: EASE, delay },
  });

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <AnimatePresence>{loading && !reduce && <Loader count={count} />}</AnimatePresence>

      <section
        ref={section}
        id="home"
        onMouseMove={(e) => {
          const r = e.currentTarget.getBoundingClientRect();
          mx.set(e.clientX - r.left);
          my.set(e.clientY - r.top);
        }}
        className={`${body.className} relative overflow-hidden bg-[#14261c] text-[#f4f5f0]`}
      >
        {/* Himalayan ridges, drifting at different speeds */}
        <div className="pointer-events-none absolute inset-x-0 top-[6%] h-[55%]" aria-hidden="true">
          {[
            ["#21412f", farY, "M0 200 L120 140 L220 175 L360 90 L480 160 L600 110 L760 190 L900 80 L1040 150 L1180 100 L1320 170 L1440 120 V320 H0Z"],
            ["#1a3326", midY, "M0 240 L140 190 L300 230 L460 150 L620 220 L800 170 L980 235 L1140 160 L1300 225 L1440 190 V320 H0Z"],
            ["#14261c", undefined, "M0 290 L180 250 L360 285 L560 235 L760 290 L960 250 L1160 288 L1440 245 V320 H0Z"],
          ].map(([fill, y, d], i) => (
            <motion.svg
              key={i}
              viewBox="0 0 1440 320"
              preserveAspectRatio="none"
              style={{ y: y as never }}
              className="absolute inset-0 h-full w-full"
              initial={{ opacity: 0 }}
              animate={ready ? { opacity: 1 } : {}}
              transition={{ duration: 1.4, delay: 0.3 + i * 0.2 }}
            >
              <path d={d as string} fill={fill as string} />
            </motion.svg>
          ))}
        </div>

        <motion.div className="pointer-events-none absolute inset-0" style={{ background: glow }} aria-hidden="true" />

        <div className="relative mx-auto max-w-6xl px-5 pb-12 pt-28 sm:px-8">
          <motion.div style={{ y: textY }} className="grid items-end gap-8 lg:grid-cols-2">
            <div>
              <motion.p
  {...go(0.1)}
  className="inline-flex items-center gap-3 border-l-4 border-[#e0555d] bg-[#f4f5f0]/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#f4f5f0]"
>
  <span>2028 Batch</span>
  <span className="h-3 w-px bg-[#f4f5f0]/30" />
  <span className="text-[#fbe3e4]">Intake Open</span>
</motion.p>

              <h1
                aria-label="Mighty Gurkha"
                className={`${display.className} mt-6 text-[clamp(4.5rem,12vw,9rem)] uppercase leading-[0.85]`}
              >
                <Line text="Mighty" start={ready ? 0.15 : -1} />
                <Line text="Gurkha" start={ready ? 0.45 : -1} className="mg-outline cursor-default" />
              </h1>
            </div>

            <div>
              <motion.div
                className="h-2 w-24 origin-left bg-[#b3202a]"
                initial={{ scaleX: 0 }}
                animate={ready ? { scaleX: 1 } : {}}
                transition={{ duration: 0.7, ease: EASE, delay: 0.9 }}
                aria-hidden="true"
              />
              <motion.p {...go(1)} className="mt-6 max-w-md text-xl leading-relaxed text-[#d5dccf]">
                Selection training for young people aiming to serve as Gurkhas in the
                British Army or the Singapore Police Force.
              </motion.p>

              <motion.div {...go(1.15)} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <motion.a
                  href="#contact"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex items-center justify-center gap-3 bg-[#b3202a] px-7 py-4 font-semibold transition-colors hover:bg-[#8f1921] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  Apply for the 2028 batch
                  <span className="transition-transform group-hover:translate-x-1.5" aria-hidden="true">→</span>
                </motion.a>
                <motion.a
                  href="#programs"
                  whileHover={{ y: -4 }}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex items-center justify-center border border-[#f4f5f0]/40 px-7 py-4 font-semibold transition-colors hover:bg-[#f4f5f0]/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                >
                  See training programs
                </motion.a>
              </motion.div>
            </div>
          </motion.div>

          {/* Full banner at its own shape: no cropping, so every face and name stays */}
          <motion.div style={{ y: bannerY }} className="mt-14">
            <motion.figure
              initial={{ clipPath: "inset(100% 0 0 0)", scale: 1.06 }}
              animate={ready ? { clipPath: "inset(0% 0 0 0)", scale: 1 } : {}}
              transition={{ duration: 1.3, ease: CURTAIN, delay: 0.7 }}
            >
              <a href="/training.jpg" target="_blank" rel="noopener" className="block">
                <Image
                  src="/training.jpg"
                  alt="Mighty Gurkha Prides, intake 2023 to 2025: trainees selected for the British Army and Singapore Police, with their names and home districts"
                  width={1864}
                  height={986}
                  sizes="(min-width: 1152px) 1088px, 100vw"
                  priority
                  className="h-auto w-full"
                />
              </a>
            </motion.figure>
            <motion.figcaption {...go(1.8)} className="mt-3 text-sm text-[#d5dccf]">
              Our 2023–2025 intake. Tap the photo to see names up close.
            </motion.figcaption>
          </motion.div>
        </div>

        {/* Scrolling ticker */}
        <div className="relative -rotate-1 overflow-hidden bg-[#b3202a] py-3" aria-hidden="true">
          <div className="mg-marquee flex w-max">
            {[0, 1].map((n) => (
              <ul key={n} className={`${display.className} flex shrink-0 items-center text-2xl uppercase tracking-wider`}>
                {ticker.map((t) => (
                  <li key={t} className="flex items-center">
                    <span className="px-6">{t}</span>
                    <span className="h-2 w-2 rotate-45 bg-[#f4f5f0]" />
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>

        <dl className="relative mt-3 bg-[#e4e1d3] text-[#14261c]">
          <div className="mx-auto grid max-w-6xl gap-6 px-5 py-7 sm:grid-cols-3 sm:px-8">
            {facts.map(([label, value], i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: EASE, delay: i * 0.12 }}
              >
                <dt className="text-sm">{label}</dt>
                <dd className={`${display.className} mt-1 text-2xl`}>{value}</dd>
              </motion.div>
            ))}
          </div>
        </dl>
      </section>
    </MotionConfig>
  );
}