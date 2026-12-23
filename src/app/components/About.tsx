"use client";

import Image from "next/image";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { motion, MotionConfig } from "framer-motion";

const body = Barlow({ subsets: ["latin"], weight: ["400", "600"] });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["700"] });

const facts = [
  ["2021", "Academy established"],
  ["5+", "Trainers"],
  ["24/7", "Mentorship access"],
];

const focus = [
  "Selection-focused physical conditioning",
  "Mock interviews and aptitude drills",
  "Mental resilience and leadership building",
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
};

export default function About() {
  return (
    <MotionConfig reducedMotion="user">
      <section id="about" className={`${body.className} bg-[#f4f5f0] py-20 text-[#14261c]`}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <motion.div {...reveal} className="relative mb-3 mr-3">
            <div className="absolute inset-0 translate-x-3 translate-y-3 bg-[#b3202a]" aria-hidden="true" />
            {/* Natural shape, so the photo isn't cropped */}
            <Image
              src="/training.jpg"
              alt="Training at Mighty Gurkha"
              width={1200}
              height={900}
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="relative h-auto w-full"
            />
          </motion.div>

          <div>
            <motion.h2 {...reveal} className={`${display.className} text-5xl uppercase leading-[0.95] sm:text-6xl`}>
              Get ready for selection
            </motion.h2>
            <motion.p {...reveal} className="mt-5 text-lg leading-relaxed">
              Mighty Gurkha Training Centre prepares aspirants for the British Army and
              Singapore Police Force Gurkhas. Alongside fitness, we build the mindset,
              discipline and awareness you need to stand out.
            </motion.p>

            <ul className="mt-8">
              {focus.map((item, i) => (
                <motion.li
                  key={item}
                  {...reveal}
                  transition={{ delay: i * 0.12 }}
                  className="border-t border-[#14261c]/20 py-4 text-lg font-semibold"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        <motion.dl {...reveal} className="mx-auto mt-16 grid max-w-6xl gap-8 px-5 sm:grid-cols-3 sm:px-8">
          {facts.map(([value, label]) => (
            <div key={label} className="flex flex-col border-l-4 border-[#b3202a] pl-4">
              <dt className="order-2">{label}</dt>
              <dd className={`${display.className} text-6xl leading-none`}>{value}</dd>
            </div>
          ))}
        </motion.dl>
      </section>
    </MotionConfig>
  );
}