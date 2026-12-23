"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SocialLinks from "./socialLinks";

const body = Barlow({ subsets: ["latin"], weight: ["400", "600"] });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["700"] });

const drills = [
  "RI-27.jpeg", "IMG_0579-min.jpg", "IMG_2408-min.jpg", "IMG_3468-min.jpg", "IMG_4476-min.jpg",
  "IMG_4477-min.jpg", "IMG_4691-min.jpg", "IMG_6882-min.jpg", "IMG_1916-min.jpg", "IMG_7227-min.jpg",
  "IMG_7145-min.jpg", "IMG_7174-min.jpg", "IMG_7658-min.jpg", "IMG_2384-min.jpg", "drill.jpeg",
];

const images = [
  ...drills.map((file) => ({ src: `/images/gallery/${file}`, alt: "Training Drill" })),
  { src: "/images/gallery/fitness.jpg", alt: "Fitness Test" },
  { src: "/images/gallery/team.jpg", alt: "Team" },
  { src: "/images/gallery/british.jpg", alt: "Selection to BA" },
];

const round = "flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#b3202a] text-white ring-2 ring-white hover:bg-[#e0555d]";

export default function GalleryPage() {
  const [selected, setSelected] = useState<number | null>(null);
  const [showAll, setShowAll] = useState(false);
  const open = selected !== null;
  const shown = showAll ? images : images.slice(0, 9);

  const step = (d: number) => setSelected((i) => (i === null ? i : (i + d + images.length) % images.length));

  // keyboard controls, and stop the page scrolling behind the viewer
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelected(null);
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    const before = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = before;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <MotionConfig reducedMotion="user">
      <main className={`${body.className} min-h-screen bg-[#14261c] text-[#f4f5f0]`}>
        <motion.header initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} className="px-5 pb-10 pt-20 text-center">
          <h1 className={`${display.className} text-[clamp(4rem,13vw,10rem)] uppercase leading-[0.88]`}>
            Gall<span className="text-[#e0555d]">ery</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-[#d5dccf]">
            A glimpse into the dedication, discipline, and teamwork that define the Mighty Gurkha Training Center.
          </p>
        </motion.header>

        <section className="mx-auto max-w-7xl px-4 pb-16">
          <div className="grid grid-flow-dense auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[14rem] lg:grid-cols-4">
            {shown.map((image, i) => (
              <motion.button
                key={image.src}
                type="button"
                onClick={() => setSelected(i)}
                aria-label={`Open photo ${i + 1}: ${image.alt}`}
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: (i % 4) * 0.08 }}
                className={`group relative overflow-hidden rounded-xl focus-visible:outline focus-visible:outline-4 focus-visible:outline-white ${i === 0 || i === 11 ? "col-span-2 row-span-2" : ""}`}
              >
                <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover transition duration-700 group-hover:scale-110" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-left font-semibold transition sm:translate-y-full sm:group-hover:translate-y-0 sm:group-focus-visible:translate-y-0">
                  {image.alt}
                </span>
              </motion.button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button type="button" onClick={() => setShowAll(!showAll)} className="rounded-full bg-[#b3202a] px-8 py-4 text-lg font-semibold hover:bg-[#8f1921]">
              {showAll ? "Show fewer" : `Show all ${images.length} photos`}
            </button>
          </div>
        </section>

        <AnimatePresence>
          {selected !== null && (
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Photo viewer"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelected(null)}
              className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-black/95 p-4"
            >
              <button type="button" autoFocus onClick={() => setSelected(null)} aria-label="Close" className={`${round} absolute right-4 top-4 z-10`}>
                <X />
              </button>
              <motion.div
                key={selected}
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 60) step(info.offset.x < 0 ? 1 : -1);
                }}
                onClick={(e) => e.stopPropagation()}
                className="relative h-[70vh] w-full max-w-5xl"
              >
                <Image src={images[selected].src} alt={images[selected].alt} fill sizes="100vw" draggable={false} className="object-contain" />
              </motion.div>
              <div onClick={(e) => e.stopPropagation()} className="flex items-center gap-5">
                <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className={round}><ChevronLeft /></button>
                <p className="min-w-40 text-center" aria-live="polite">
                  {images[selected].alt}
                  <span className="block text-sm text-[#d5dccf]">{selected + 1} of {images.length}</span>
                </p>
                <button type="button" onClick={() => step(1)} aria-label="Next photo" className={round}><ChevronRight /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <SocialLinks />
      </main>
    </MotionConfig>
  );
}