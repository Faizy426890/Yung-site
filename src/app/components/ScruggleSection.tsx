"use client";

import { useEffect, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Unbounded, DM_Sans } from "next/font/google";
import { Play, Flame, Mic2, ExternalLink, Youtube } from "lucide-react";
import { pauseSiteAudio } from "./SiteAudio";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

const ARTIST = "Yung Ravage";
const VIDEO_ID = "I-hvOQC3ZAY";
const TITLE = "Scruggle";
const THUMB = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;
const WATCH = `https://www.youtube.com/watch?v=${VIDEO_ID}`;
const EMBED = `https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0&modestbranding=1`;

const POINTS = [
  { icon: Flame, title: "Raw & Honest", desc: "Real stories, no filter" },
  { icon: Mic2, title: "Built for the Grind", desc: "Motivation in every bar" },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.2 } } as const;

export default function ScruggleSection() {
  const [playing, setPlaying] = useState(false);

  // Starting this video pauses the site-wide background song
  useEffect(() => {
    if (playing) pauseSiteAudio();
  }, [playing]);

  return (
    <section
      id="scruggle"
      className={`${body.className} relative isolate overflow-hidden bg-[#0b0910] py-20 text-white sm:py-24 lg:py-28`}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-40 top-1/3 h-[30rem] w-[30rem] rounded-full bg-violet-700/20 blur-[140px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* ---------- Header ---------- */}
        <motion.div {...inView} variants={stagger} className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <motion.span
              variants={fadeUp}
              className={`${display.className} inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-300 sm:text-[11px]`}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" />
              Out Now
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className={`${display.className} mt-5 text-[clamp(2.5rem,9vw,5rem)] font-black leading-[0.95] tracking-[-0.03em]`}
            >
              {TITLE}
            </motion.h2>
          </div>

          <motion.a
            variants={fadeUp}
            href={WATCH}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl border border-violet-400/30 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-violet-200 backdrop-blur-md transition-all duration-300 hover:border-violet-300/60 hover:bg-violet-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Watch on YouTube
            <ExternalLink className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </motion.a>
        </motion.div>

        {/* ---------- Spotlight card ---------- */}
        <motion.div
          {...inView}
          variants={fadeUp}
          className="relative mt-10 overflow-hidden rounded-3xl border border-violet-400/20 bg-[#120e1a] shadow-[0_40px_120px_-40px_rgba(139,92,246,0.55)] sm:mt-12"
        >
          {/* Faded cover as card background (like the reference) */}
          <div aria-hidden className="absolute inset-0 -z-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={THUMB} alt="" className="h-full w-full scale-110 object-cover opacity-25 blur-[2px] grayscale-[40%]" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0b0910]/95 via-[#0b0910]/80 to-violet-950/70" />
          </div>

          <div className="relative grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12 lg:p-12">
            {/* Player (shows first on mobile) */}
            <div className="order-1 lg:order-2">
              <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl">
                {playing ? (
                  <iframe
                    src={EMBED}
                    title={`${TITLE} by ${ARTIST}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 h-full w-full"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setPlaying(true)}
                    aria-label={`Play ${TITLE}`}
                    className="group absolute inset-0 h-full w-full"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={THUMB}
                      alt={`${TITLE} cover`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/20" />
                    <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-[0_10px_40px_-5px_rgba(192,38,211,0.8)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                      <span className="absolute inset-0 animate-ping rounded-full bg-fuchsia-500/30" />
                      <Play className="ml-1 h-7 w-7 fill-white text-white sm:h-8 sm:w-8" />
                    </span>
                    <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-md">
                      <Youtube className="h-3.5 w-3.5 text-[#ff0033]" />
                      Official Video
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Text */}
            <motion.div {...inView} variants={stagger} className="order-2 lg:order-1">
              <motion.p
                variants={fadeUp}
                className={`${display.className} text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-300 sm:text-[11px]`}
              >
                Single · {ARTIST}
              </motion.p>

              <motion.h3
                variants={fadeUp}
                className={`${display.className} mt-4 text-[clamp(2.25rem,8vw,4rem)] font-black leading-[0.95] tracking-[-0.03em]`}
              >
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  {TITLE}.
                </span>
              </motion.h3>

              <motion.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-violet-100/70 sm:text-lg">
                A raw, honest record from {ARTIST}, built from the grind and made for anyone still pushing through.
                The kind of track that hits different when you know the story behind it.
              </motion.p>

              <motion.ul variants={stagger} className="mt-7 space-y-4">
                {POINTS.map((p) => (
                  <motion.li key={p.title} variants={fadeUp} className="flex items-center gap-4">
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-violet-400/25 bg-violet-500/10">
                      <p.icon className="h-5 w-5 text-violet-300" />
                    </span>
                    <span>
                      <span className={`${display.className} block text-base font-semibold`}>{p.title}</span>
                      <span className="mt-0.5 block text-sm text-violet-200/60">{p.desc}</span>
                    </span>
                  </motion.li>
                ))}
              </motion.ul>

              <motion.div variants={fadeUp} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  className={`${display.className} inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-4 text-sm font-semibold uppercase tracking-wider shadow-[0_10px_40px_-8px_rgba(139,92,246,0.75)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400`}
                >
                  <Play className="h-4 w-4 fill-white" />
                  Play Now
                </button>
                <a
                  href="#music"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 bg-black/30 px-7 py-4 text-sm font-semibold transition-all duration-300 hover:border-white/40 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
                >
                  Full Catalog
                </a>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}