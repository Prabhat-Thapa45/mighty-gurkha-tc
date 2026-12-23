'use client'
import React, { useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion, useInView, useReducedMotion } from "framer-motion";
import { Quote, Star, ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

const css = `@keyframes rv-fill { from { transform: scaleX(0); } to { transform: scaleX(1); } }`;
const reviewsData = [
  {
    name: "Binod Tamang",
    text: "Joining the British Army felt like a distant dream, but MGTC made it possible. Their expert training, discipline, and constant encouragement helped me succeed. I’m now living my dream and if you’re serious about your future, MGTC is where your journey should begin.",
    image: "/images/reviewer/binodTamang.jpg",
  },
  {
    name: "Tejendra Budha Magar",
    text: "Thank you mgtc for helping me reach my career by being my foundation even in tough situations. Mgtc is all about winning, teamwork and pushing beyond your limits. Jaya mgtc.",
    image: "/images/reviewer/tejendra.jpeg",
  },
  {
    name: "Puskar Khand Thakuri",
    text: "I want to express my heartfelt gratitude to the Mighty Gurkha Training Center. The guidance, discipline, and motivation I received during my training played a vital role in my success. Thank you for helping me turn my dream into reality.",
    image: "/images/reviewer/puskarKhand.jpg",
  },
  {
    name: "Samir Tamang",
    text: "At MGTC, I wasn't just trained—I was transformed. Every challenge there broke my limits and built my strength, shaping me into a warrior who carries the Gurkha’s legacy with pride.",
    image: "/images/reviewer/samirTamang.jpeg",
  },
  {
    name: "Abhinash Chand",
    text: "My name is Abhinash Chand from the Gulmi district, and I'm currently serving in the British Army as a Gurkha soldier. It’s been almost 2 years in the military. Before that, I was in a village in Gulmi, a rural area. I came to Pokhara with a big dream, and I was able to achieve it with the help of my parents and the Mighty Gurkha Training Centre. I can proudly say that the Mighty Gurkha Training Centre is one of the best in all of Nepal. It was established just 3 years ago but has already helped produce many British Gurkhas and Singapore Police Force recruits. Hopefully, it will continue this outstanding training for young Gurkhas. It provides a great opportunity for those who want to join. The best quality training, excellent education classes, a proper diet, and a well-managed hostel are also available at this training center. I have never been upset about why I chose this one instead of another. Lastly, I want to say that if you really want to change your life from a civilian to a soldier, the Mighty Gurkha Training Centre is the best choice, and you won’t feel regret for your entire life.",
    image: "/images/reviewer/avinashChand.jpg",
  },
  {
    name: "Sahan Chandra Shah",
    text: "I had the opportunity to train at Mighty Gurkha Training Center for 3 months in preparation for the final selection of the British Army. The training was intense, disciplined, and well-structured — exactly what is needed to prepare both physically and mentally. The instructors were highly experienced, supportive, and motivated us to push beyond our limits. I’m grateful for the guidance and environment provided here that helped me get selected for the British Army. Whether you’re aiming to join the British Army, Singapore Police Force, or improve your fitness and discipline, this is the right place",
    image: "/images/reviewer/sahanShah.JPG",
  },
  {
    name: "Mukesh Pun Magar",
    text: "I would like to sincerely thank you so much mighty gurkha training center for helping me fulfill my dream. Without your excellent training, guidance, and support, this would not have been possible. A special thanks to Krisha Dai, Abinash Guruji and Sakcham Dai.",
    image: "/images/reviewer/mukeshPun.JPG",
  },
  {
    name: "Purna Bahadur Thapa",
    text: "I would like to express my deepest gratitude to Krishna Dai and all the instructors for your outstanding guidance and support throughout my preparation for the Singapore Police Force. Your dedication, training, and unwavering encouragement have been instrumental in helping me grow both mentally and physically. Thank you for believing in us and equipping us with the knowledge and confidence needed to take on this journey with pride and purpose. We are truly thankful to be part of the center. Thank you, Krishna Dai.",
    image: "/images/reviewer/purnaThapa.JPG",
  },
  {
    name: "Suman Tamnag",
    text: "Joining the British Army was my dream, and MGTC turned that dream into a plan. The disciplined drills, interview coaching, and continuous support helped me pass the selection process with confidence. I’m proud to wear the uniform and serve with honor.",
    image: "/images/reviewer/sumanTamang.JPG",
  },
];
const button =
  "flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg hover:bg-emerald-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

export default function Reviews() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [holding, setHolding] = useState(false); // mouse or keyboard is on the card
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.4 });

  const total = reviewsData.length;
  const review = reviewsData[active];
  const go = (i: number) => setActive((i + total) % total);
  // longer reviews stay on screen longer
  const seconds = Math.max(7, review.text.split(" ").length / 3);
  const running = inView && !paused && !holding;

  return (
    <MotionConfig reducedMotion="user">
      <style>{css}</style>
      <section id="reviews" className="overflow-hidden bg-slate-50 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center">
            <p className="flex items-center justify-center gap-2 text-sm font-bold uppercase tracking-widest text-emerald-600">
              <Star size={16} className="fill-emerald-600" /> Success Stories
            </p>
            <h2 className="mt-3 text-4xl font-black leading-tight text-slate-900 sm:text-5xl">
              Trusted by Hundreds of <span className="text-emerald-600">Future Gurkhas.</span>
            </h2>
            <p className="mt-4 italic text-slate-500">
              &quot;Honest feedback from our recruits who are now serving in the British Army and SPF.&quot;
            </p>
          </motion.div>

          {/* spotlight card */}
          <div
            ref={box}
            onMouseEnter={() => setHolding(true)}
            onMouseLeave={() => setHolding(false)}
            onFocus={() => setHolding(true)}
            onBlur={() => setHolding(false)}
            className="relative mt-12 overflow-hidden rounded-3xl bg-white shadow-xl"
          >
            {!reduce && (
              <div
                key={active}
                onAnimationEnd={() => go(active + 1)}
                className="absolute inset-x-0 top-0 h-1.5 origin-left bg-emerald-500"
                style={{ animation: `rv-fill ${seconds}s linear forwards`, animationPlayState: running ? "running" : "paused" }}
              />
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.35 }}
                drag="x"
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 60) go(active + (info.offset.x < 0 ? 1 : -1));
                }}
                className="grid gap-8 p-6 sm:p-10 md:grid-cols-[220px_1fr]"
              >
                <div className="text-center">
                  <motion.div
                    initial={{ scale: 0.6, rotate: -8 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 160, damping: 12 }}
                    className="relative mx-auto h-40 w-40 overflow-hidden rounded-full border-4 border-emerald-500 shadow-lg md:h-52 md:w-52"
                  >
                    <Image src={review.image} alt={review.name} fill sizes="208px" draggable={false} className="object-cover" />
                  </motion.div>
                  <h3 className="mt-4 text-xl font-black text-slate-900">{review.name}</h3>
                  <p className="mt-1 text-xs font-bold uppercase tracking-wider text-emerald-600">Successfully Selected</p>
                  <div className="mt-3 flex justify-center gap-1">
                    {[0, 1, 2, 3, 4].map((s) => (
                      <motion.span key={s} initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2 + s * 0.08, type: "spring" }}>
                        <Star size={18} className="fill-amber-400 text-amber-400" />
                      </motion.span>
                    ))}
                  </div>
                </div>

                <div className="relative">
                  <Quote aria-hidden="true" className="h-12 w-12 text-emerald-200" />
                  <blockquote tabIndex={0} className="mt-3 h-64 overflow-y-auto pr-2 text-lg leading-relaxed text-slate-700">
                    {review.text}
                  </blockquote>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* controls */}
          <div className="mt-6 flex items-center justify-center gap-4">
            <button type="button" className={button} onClick={() => go(active - 1)} aria-label="Previous review">
              <ChevronLeft />
            </button>
            {!reduce && (
              <button type="button" className={button} onClick={() => setPaused(!paused)} aria-label={paused ? "Play reviews" : "Pause reviews"}>
                {paused ? <Play size={20} /> : <Pause size={20} />}
              </button>
            )}
            <button type="button" className={button} onClick={() => go(active + 1)} aria-label="Next review">
              <ChevronRight />
            </button>
          </div>

          {/* every face, one tap away */}
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            {reviewsData.map((r, i) => (
              <motion.button
                key={r.name}
                type="button"
                onClick={() => go(i)}
                whileHover={{ y: -6, scale: 1.1 }}
                aria-label={`Read ${r.name}'s review`}
                aria-current={i === active ? "true" : undefined}
                className={`relative h-14 w-14 overflow-hidden rounded-full border-4 transition ${i === active ? "border-emerald-500" : "border-transparent opacity-50 grayscale hover:opacity-100 hover:grayscale-0"}`}
              >
                <Image src={r.image} alt="" fill sizes="56px" className="object-cover" />
              </motion.button>
            ))}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}