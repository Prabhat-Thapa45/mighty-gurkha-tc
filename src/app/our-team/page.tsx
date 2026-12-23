"use client";

import Image from "next/image";
import { useState } from "react";
import { Barlow, Barlow_Condensed } from "next/font/google";
import { MotionConfig, motion } from "framer-motion";

const body = Barlow({ subsets: ["latin"], weight: ["400", "600"] });
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["700"] });

type Member = { name: string; role: string; responsibilities: string; image: string };

const team: Member[] = [
  { name: "Krishna Tamang", role: "Founder & Program Executor", responsibilities: "Lead the vision, oversee programs, and ensure smooth execution of all planned activities.", image: "/images/team/krishna.jpg" },
  { name: "Jit Tamang", role: "Coordinator & Advisor", responsibilities: "Coordinate schedules, logistics, and provide strategic advice.", image: "/images/team/jitTamang.jpeg" },
  { name: "Bimal Gurung", role: "Digital Media Specialist", responsibilities: "Capture high-quality event footage, edit videos, and provide creative guidance.", image: "/images/team/bimal.jpeg" },
  { name: "Visek Parajuli", role: "Digital Marketing", responsibilities: "Promote events online, manage social media reach and engagement.", image: "/images/team/visek.jpg" },
  { name: "Prabhat Thapa", role: "IT Support & Social Media", responsibilities: "Develop and maintain the website, assist in social media content creation.", image: "/images/team/prabhat.jpg" },
  { name: "Sujan Gurung", role: "Reel Creator & MC", responsibilities: "Create engaging reels for social media and host the Bhadra 6 event.", image: "/images/team/sujan.jpg" },
  { name: "Deepak Bastola", role: "Advisor", responsibilities: "Provide strategic advice and event improvement suggestions.", image: "/images/team/deepak.jpg" },
  { name: "Prajwal Gurung", role: "Legal Advisor", responsibilities: "Provides legal advice to the organisation.", image: "/images/team/prajwal.jpg" },
];

const coreTeam: Member[] = [
  { name: "Kushal Magar", role: "Head P.T.I.", responsibilities: "Make training plans and monitor daily training.", image: "/images/core-team/kushalMagar.jpg" },
  { name: "Suraj Tamang", role: "Trainer", responsibilities: "Guide physical, mental, and aptitude development.", image: "/images/core-team/surajTamang.jpeg" },
  { name: "Ayush Pandey", role: "Trainer", responsibilities: "Specialize in endurance and agility programs.", image: "/images/core-team/ayushPandey.jpg" },
  { name: "Kamal Budha Magar", role: "Trainer", responsibilities: "Oversee obstacle course training and stamina building.", image: "/images/core-team/kamalMagar.jpeg" },
  { name: "Muskan Gurung", role: "Trainer", responsibilities: "Oversee obstacle course training and stamina building.", image: "/images/core-team/muskanGurung.jpeg" },
  { name: "Kanchhi Maya Tamang", role: "Kitchen & Nutrition", responsibilities: "Prepare healthy and nutritious meals for trainees.", image: "/images/core-team/kanchhiMayaTamang.jpeg" },
];

const groups = { "Leadership team": team, "Core support": coreTeam };
type Group = keyof typeof groups;

const rise = { hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 0.6 } } };

export default function OurTeamPage() {
  const [group, setGroup] = useState<Group>("Leadership team");

  return (
    <MotionConfig reducedMotion="user">
      <main className={`${body.className} overflow-hidden bg-[#14261c] text-[#f4f5f0]`}>
        {/* Header */}
        <motion.header initial="hide" animate="show" variants={rise} className="px-5 pb-12 pt-20 text-center">
          <h1 className={`${display.className} text-[clamp(4rem,13vw,10rem)] uppercase leading-[0.88]`}>
            Our <span className="text-[#e0555d]">Team</span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-[#d5dccf]">
            Meet the dedicated individuals behind the Mighty Gurkha Training Center, united by passion, discipline, and commitment to excellence.
          </p>
        </motion.header>

        {/* Founder message */}
        <motion.section initial="hide" whileInView="show" viewport={{ once: true, amount: 0.3 }} variants={rise} className="bg-[#b3202a] px-5 py-12">
          <div className="mx-auto flex max-w-5xl flex-col items-center gap-8 md:flex-row">
            <div className="relative h-52 w-52 shrink-0 overflow-hidden rounded-full border-4 border-white">
              <Image src="/images/team/krishna.jpg" alt="Krishna Tamang" fill sizes="208px" className="object-cover" />
            </div>
            <div className="text-center md:text-left">
              <h2 className={`${display.className} text-4xl uppercase`}>Message from the Founder</h2>
              <p className="mt-4 text-lg leading-relaxed">
                At Mighty Gurkha Training Center, our mission is not only to train candidates for the British and Singapore Gurkha selections, but also to instill in them the discipline, resilience, and leadership needed to succeed in life. Every program is designed to challenge limits, strengthen character, and inspire excellence.
              </p>
              <p className="mt-4 font-semibold">Krishna Tamang</p>
            </div>
          </div>
        </motion.section>

        {/* One group at a time keeps the page short */}
        <section id="team-section" className="mx-auto max-w-7xl px-4 py-16">
          <div className="flex flex-wrap justify-center gap-2">
            {(Object.keys(groups) as Group[]).map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setGroup(name)}
                aria-pressed={group === name}
                className="relative rounded-full border border-white/25 px-6 py-3 font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-white"
              >
                {group === name && <motion.span layoutId="team-pill" className="absolute inset-0 rounded-full bg-[#b3202a]" />}
                <span className="relative">{name} ({groups[name].length})</span>
              </button>
            ))}
          </div>

          <motion.ul
            key={group}
            initial="hide"
            animate="show"
            variants={{ hide: {}, show: { transition: { staggerChildren: 0.08 } } }}
            className="mt-10 flex flex-wrap justify-center gap-4"
          >
            {groups[group].map((m) => (
              <motion.li
                key={m.name}
                variants={rise}
                whileHover={{ y: -10 }}
                className="group w-[calc(50%-0.5rem)] overflow-hidden rounded-2xl bg-[#e4e1d3] text-[#14261c] shadow-lg lg:w-[calc(25%-0.75rem)]"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={m.image}
                    alt={m.name}
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover object-top transition duration-500 group-hover:scale-110"
                  />
                </div>
                <div className="border-t-4 border-[#b3202a] p-3 sm:p-5">
                  <h3 className={`${display.className} text-2xl uppercase leading-none`}>{m.name}</h3>
                  <p className="mt-1 text-sm font-semibold text-[#b3202a]">{m.role}</p>
                  <p className="mt-2 text-sm leading-snug">{m.responsibilities}</p>
                </div>
              </motion.li>
            ))}
          </motion.ul>
        </section>
      </main>
    </MotionConfig>
  );
}