"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";
import {
  Dumbbell, Target, Shield, Brain, Sparkles,
  FileSearch, BookOpen, Home, Users, type LucideIcon,
} from "lucide-react";

const body = Barlow({ subsets: ["latin"], weight: ["400", "600"] });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["700"] });

const EASE = [0.16, 1, 0.3, 1] as const;

type Theme = { bg: string; fg: string; soft: string; line: string; chip: string };
const themes = {
  Body: { bg: "#b3202a", fg: "#ffffff", soft: "#fbe3e4", line: "rgba(255,255,255,.35)", chip: "rgba(255,255,255,.14)" },
  Mind: { bg: "#e4e1d3", fg: "#14261c", soft: "#2f4538", line: "rgba(20,38,28,.3)", chip: "rgba(20,38,28,.08)" },
  Support: { bg: "#21412f", fg: "#f4f5f0", soft: "#d5dccf", line: "rgba(244,245,240,.3)", chip: "rgba(244,245,240,.1)" },
} satisfies Record<string, Theme>;

type Item = { group: keyof typeof themes; title: string; icon: LucideIcon; desc: string; points: string[] };
const items: Item[] = [
  { group: "Body", title: "Foundation fitness", icon: Dumbbell, desc: "Cardio endurance, strength, flexibility and injury-proofing for new aspirants.", points: ["VO₂ max and stamina", "Core strength and agility", "Nutrition guidance"] },
  { group: "Body", title: "Selection prep", icon: Target, desc: "Focused training for British Gurkha Army and Singapore Gurkha Contingent standards.", points: ["Pull-ups and push-ups", "Carrying bags and weights", "Doko carry"] },
  { group: "Mind", title: "Discipline and mindset", icon: Shield, desc: "Routine, time management, teamwork, ethics and mental resilience.", points: ["Drill basics", "Leadership tasks", "Stress inoculation"] },
  { group: "Mind", title: "Aptitude and interview", icon: Brain, desc: "Verbal, numerical, situational judgment and interview practice.", points: ["Mock interviews", "Reasoning drills", "Communication skills"] },
  { group: "Mind", title: "Personality development", icon: Sparkles, desc: "Build confidence, discipline and leadership skills.", points: ["Leadership training", "Public speaking", "Confidence building"] },
  { group: "Mind", title: "Exam readiness", icon: BookOpen, desc: "Guided study groups for written papers, where your selection has them.", points: ["Study plans", "Practice tests", "Feedback and review"] },
  { group: "Support", title: "Document checks", icon: FileSearch, desc: "Early checks so your documents meet selection requirements.", points: ["Document verification", "Guidance on requirements", "Error correction"] },
  { group: "Support", title: "Hostel", icon: Home, desc: "Comfortable, secure accommodation so you can focus fully on preparation.", points: ["Clean and safe rooms", "Nutritious meals", "24/7 supervision"] },
  { group: "Support", title: "Your trainers", icon: Users, desc: "Experienced ex-servicemen and certified coaches guide you at every step.", points: ["Personal coaching", "Progress tracking", "Expert guidance"] },
];

const css = `
.mg-outline-num { -webkit-text-stroke: 2px currentColor; color: transparent; }
.mg-track { scrollbar-width: none; }
.mg-track::-webkit-scrollbar { display: none; }
@media (prefers-reduced-motion: no-preference) {
  .mg-left { animation: mg-left 1.4s ease-in-out infinite; }
  .mg-right { animation: mg-right 1.4s ease-in-out infinite; }
}
@keyframes mg-left { 50% { transform: translateX(-6px); } }
@keyframes mg-right { 50% { transform: translateX(6px); } }
`;

const stagger = { hide: {}, show: { transition: { staggerChildren: 0.07 } } };
const rise = { hide: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } } };

/* Words rise out of a mask */
function Words({ text }: { text: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i} className="mr-[0.25em] inline-block overflow-hidden py-[0.04em] align-bottom">
          <motion.span className="inline-block" variants={{ hide: { y: "110%" }, show: { y: 0, transition: { duration: 0.8, ease: EASE } } }}>
            {w}
          </motion.span>
        </span>
      ))}
    </>
  );
}

function Card({ item, index, active }: { item: Item; index: number; active: boolean }) {
  const t = themes[item.group];
  const Icon = item.icon;

  return (
    <motion.div animate={{ scale: active ? 1 : 0.93 }} transition={{ duration: 0.5, ease: EASE }} className="relative grid w-[88%] shrink-0 snap-center sm:w-[calc(100%-9rem)]">
    <motion.article
      variants={stagger}
      initial="hide"
      whileInView="show"
      viewport={{ once: true, amount: 0.4 }}
      aria-label={`${index + 1} of ${items.length}: ${item.title}`}
      style={{ backgroundColor: t.bg, color: t.fg }}
      className="relative grid min-h-[32rem] content-between gap-6 overflow-hidden p-6 sm:p-10 lg:grid-cols-[1.1fr_1fr] lg:content-stretch lg:gap-16"
    >
      <motion.span
        aria-hidden="true"
        variants={{ hide: { opacity: 0, x: 80 }, show: { opacity: 0.3, x: 0, transition: { duration: 1, ease: EASE } } }}
        className={`${display.className} mg-outline-num pointer-events-none absolute -top-2 right-4 select-none text-[11rem] leading-none lg:text-[18rem]`}
      >
        {String(index + 1).padStart(2, "0")}
      </motion.span>

      <div className="relative flex flex-col justify-between gap-6">
        <div>
          <motion.p variants={rise} className="flex items-center gap-3 text-sm font-semibold uppercase tracking-[0.25em]">
            <span className="h-px w-10" style={{ background: t.fg }} />
            {item.group}
          </motion.p>
          <motion.div
            variants={{ hide: { scale: 0.3, rotate: -90, opacity: 0 }, show: { scale: 1, rotate: 0, opacity: 1, transition: { type: "spring", stiffness: 120, damping: 12 } } }}
            className="mt-6 inline-block"
          >
            <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}>
              <Icon className="h-16 w-16 sm:h-20 sm:w-20" strokeWidth={1.4} aria-hidden="true" />
            </motion.div>
          </motion.div>
        </div>
        <div>
          <h3 className={`${display.className} text-[clamp(2.75rem,6vw,5.5rem)] uppercase leading-[0.9]`}>
            <Words text={item.title} />
          </h3>
          <motion.p variants={rise} className="mt-4 max-w-lg text-lg leading-relaxed sm:text-xl" style={{ color: t.soft }}>
            {item.desc}
          </motion.p>
        </div>
      </div>

      <ul className="relative flex flex-col justify-end">
        {item.points.map((p, i) => (
          <motion.li
            key={p}
            variants={{ hide: { opacity: 0, x: 70 }, show: { opacity: 1, x: 0, transition: { duration: 0.7, ease: EASE } } }}
            whileHover={{ x: 12 }}
            className="relative flex items-center gap-4 py-5 text-xl font-semibold sm:text-2xl"
          >
            <motion.span
              aria-hidden="true"
              variants={{ hide: { scaleX: 0 }, show: { scaleX: 1, transition: { duration: 0.9, ease: EASE } } }}
              className="absolute inset-x-0 top-0 h-px origin-left"
              style={{ background: t.line }}
            />
            <span aria-hidden="true" className={`${display.className} flex h-10 w-10 shrink-0 items-center justify-center`} style={{ background: t.chip }}>
              {i + 1}
            </span>
            {p}
          </motion.li>
        ))}
      </ul>
    </motion.article>
      <div aria-hidden="true" className={`pointer-events-none absolute inset-0 bg-black transition-opacity duration-500 ${active ? "opacity-0" : "opacity-45"}`} />
    </motion.div>
  );
}

function Arrow({ side, disabled, onClick }: { side: "left" | "right"; disabled: boolean; onClick: () => void }) {
  const left = side === "left";
  return (
    <div className={`pointer-events-none absolute inset-y-0 z-10 flex items-center ${left ? "left-0" : "right-0"}`}>
      <motion.button
        type="button"
        onClick={onClick}
        disabled={disabled}
        aria-label={left ? "Previous" : "Next"}
        whileHover={{ scale: 1.18 }}
        whileTap={{ scale: 0.9 }}
        className="pointer-events-auto flex h-11 w-11 items-center justify-center rounded-full bg-[#b3202a] text-2xl text-white shadow-lg shadow-black/40 ring-2 ring-white transition-colors hover:bg-[#e0555d] disabled:pointer-events-none disabled:opacity-0 focus-visible:outline focus-visible:outline-4 focus-visible:outline-white sm:h-16 sm:w-16 sm:text-3xl"
      >
        <span aria-hidden="true" className={left ? "mg-left" : "mg-right"}>{left ? "←" : "→"}</span>
      </motion.button>
    </div>
  );
}

export default function Services() {
  const reduce = useReducedMotion();
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // scroll position that centres card i
  const leftOf = (el: HTMLDivElement, i: number) => {
    const c = el.children[i] as HTMLElement;
    return c.offsetLeft - (el.clientWidth - c.offsetWidth) / 2;
  };

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const next = Math.max(0, Math.min(items.length - 1, i));
    el.scrollTo({ left: leftOf(el, next), behavior: reduce ? "auto" : "smooth" });
  };

  const onScroll = () => {
    const el = track.current;
    if (!el) return;
    if (el.scrollLeft <= 2) return setActive(0);
    if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 2) return setActive(items.length - 1);
    const distances = items.map((_, i) => Math.abs(leftOf(el, i) - el.scrollLeft));
    setActive(distances.indexOf(Math.min(...distances)));
  };

  const router = useRouter();
  const tabs = useRef<HTMLDivElement>(null);

  // keep the selected title centred in the row (moves only the row, not the page)
  useEffect(() => {
    const row = tabs.current;
    const tab = row?.children[active] as HTMLElement | undefined;
    if (!row || !tab) return;
    row.scrollTo({ left: tab.offsetLeft - (row.clientWidth - tab.offsetWidth) / 2, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="services" aria-roledescription="carousel" aria-labelledby="services-title" className={`${body.className} bg-[#14261c] py-16 text-[#f4f5f0]`}>
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <motion.div initial="hide" whileInView="show" viewport={{ once: true }} variants={stagger} className="flex flex-wrap items-end justify-between gap-4">
            <h2 id="services-title" className={`${display.className} text-[clamp(3.5rem,9vw,7.5rem)] uppercase leading-[0.9]`}>
              <Words text="What you’ll train" />
            </h2>
            <span className="tabular-nums text-[#d5dccf]" aria-live="polite">{active + 1} of {items.length}</span>
          </motion.div>

          {/* jump straight to any area */}
          <div ref={tabs} className="mg-track relative mt-6 flex gap-2 overflow-x-auto p-1 lg:flex-wrap">
            {items.map((item, i) => (
              <button
                key={item.title}
                type="button"
                onClick={() => goTo(i)}
                aria-current={active === i ? "true" : undefined}
                className={`shrink-0 border-b-4 px-3 py-2 font-semibold transition-colors ${active === i ? "border-[#e0555d] text-white" : "border-white/15 text-[#d5dccf] hover:border-white/50"}`}
              >
                {item.title}
              </button>
            ))}
          </div>

          <div className="relative mt-5">
          <Arrow side="left" disabled={active === 0} onClick={() => goTo(active - 1)} />
          <Arrow side="right" disabled={active === items.length - 1} onClick={() => goTo(active + 1)} />
          <div
            ref={track}
            onScroll={onScroll}
            tabIndex={0}
            aria-label="Training areas, swipe or use arrow keys"
            onKeyDown={(e) => {
              if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
              e.preventDefault();
              goTo(active + (e.key === "ArrowRight" ? 1 : -1));
            }}
            className="mg-track relative flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
          >
            {items.map((item, i) => (
              <Card key={item.title} item={item} index={i} active={active === i} />
            ))}
          </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
            <h3 className={`${display.className} text-4xl uppercase`}>Ready to start?</h3>
            <Link href="#contact" onClick={(e) => {
              e.preventDefault();
              if (window.location.pathname === "/") {
                document.querySelector("#contact")?.scrollIntoView({ behavior: "smooth" });
              } else {
                router.push("/#contact");
              }
            }} className="bg-[#b3202a] px-8 py-4 text-lg font-semibold transition-colors hover:bg-[#8f1921] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
              Apply for the 2028 batch
            </Link>
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}