"use client";

import { motion, type Variants } from "framer-motion";
import { Unbounded, DM_Sans } from "next/font/google";
import { Music, Heart, Sparkles, Users, TrendingUp, Quote, ArrowUpRight } from "lucide-react";
import MusicSection from "./MusicSection";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

const PORTRAIT =
  "https://img.magnific.com/premium-photo/silhouette-rap-singer-performing-stage-bright-blue-background-with-hip-hop-artist-performing-concert-night-club_1162141-5543.jpg?semt=ais_hybrid&w=740&q=80";
const INSET =
  "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQh_x56AEfBbFL62BprM7_QESjGfF_hRAgoe42Z4w12bg&s=10";
const YOUTUBE = "https://www.youtube.com/channel/UCNKynbHhfQq58XWygZAfQlQ";

const VALUES = [
  "Legacy & Family",
  "Artistic Excellence",
  "Spreading Positivity",
  "Empowering Others",
  "Authentic Expression",
  "Community Impact",
];

const STATS = [
  { label: "Years Active", value: "10+", icon: TrendingUp },
  { label: "Projects", value: "50+", icon: Music },
  { label: "Global Reach", value: "1M+", icon: Users },
  { label: "Impact", value: "∞", icon: Heart },
];

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.2 } } as const;

export default function AboutSection() {
  return (
    <>
      {/* ================= LEGACY ARTIST ================= */}
      <section
        id="about"
        className={`${body.className} relative isolate overflow-hidden bg-[#0b0910] pb-16 pt-20 text-white sm:pt-24 lg:pb-24 lg:pt-32`}
      >
        {/* Background */}
        <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-40 top-20 h-[30rem] w-[30rem] rounded-full bg-violet-700/20 blur-[140px]" />
          <div className="absolute -right-40 bottom-0 h-[32rem] w-[32rem] rounded-full bg-fuchsia-600/10 blur-[140px]" />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
          {/* ---------- Header ---------- */}
          <motion.div {...inView} variants={stagger} className="max-w-4xl">
            <motion.span
              variants={fadeUp}
              className={`${display.className} inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-300 sm:text-[11px]`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              Legacy Artist
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className={`${display.className} mt-5 text-[clamp(2.25rem,8.5vw,5.5rem)] font-black leading-[0.95] tracking-[-0.03em]`}
            >
              The Art of{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                Robert Bernard.
              </span>
            </motion.h2>

            <motion.p variants={fadeUp} className="mt-5 max-w-2xl text-base leading-relaxed text-violet-100/65 sm:text-lg">
              A journey of legacy, art and positivity, from Atlanta, Georgia to Detroit, Michigan.
            </motion.p>
          </motion.div>

          {/* ---------- Main grid ---------- */}
          <div className="mt-12 grid gap-12 lg:mt-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
            {/* Photo composition */}
            <motion.div {...inView} variants={fadeUp} className="relative mx-auto w-full max-w-md lg:max-w-none">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-white/10 bg-[#16121f] shadow-[0_40px_100px_-40px_rgba(139,92,246,0.6)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={PORTRAIT}
                  alt="Robert Bernard"
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0b0910] via-[#0b0910]/10 to-transparent" />
                <div className="absolute inset-0 bg-violet-900/20 mix-blend-multiply" />

                <div className="absolute inset-x-5 bottom-5 sm:inset-x-6 sm:bottom-6">
                  <p className={`${display.className} text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-300`}>
                    The Visionary
                  </p>
                  <p className={`${display.className} mt-1.5 text-xl font-bold sm:text-2xl`}>Crafting Legacy Through Music</p>
                </div>
              </div>

              {/* Inset photo, desktop/tablet only so mobile stays clean */}
              <div className="absolute -bottom-8 -right-6 hidden aspect-square w-40 overflow-hidden rounded-2xl border-4 border-[#0b0910] shadow-2xl sm:block lg:-right-10 lg:w-48">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={INSET} alt="Robert Bernard in the studio" loading="lazy" className="h-full w-full object-cover" />
              </div>

              {/* Floating badge */}
              <div className="absolute -top-4 left-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0b0910]/80 px-3.5 py-2 backdrop-blur-xl sm:left-6">
                <span className="h-2 w-2 animate-pulse rounded-full bg-fuchsia-400" />
                <span className="text-xs font-medium text-white/85">Atlanta · Detroit</span>
              </div>
            </motion.div>

            {/* Story */}
            <motion.div {...inView} variants={stagger} className="flex flex-col justify-center">
              <motion.h3
                variants={fadeUp}
                className={`${display.className} flex items-center gap-3 text-2xl font-bold sm:text-3xl`}
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-500/15">
                  <Music className="h-5 w-5 text-violet-300" />
                </span>
                The Artist
              </motion.h3>

              <motion.p variants={fadeUp} className="mt-6 text-base leading-relaxed text-white/75 sm:text-lg">
                Born in Atlanta, Georgia and raised in Detroit, Michigan, Robert Bernard is more than an artist. He&apos;s a
                visionary with a purpose, driven to create lasting impact not just for himself, but for generations to
                come.
              </motion.p>

              {/* Pull quote */}
              <motion.figure
                variants={fadeUp}
                className="relative mt-8 overflow-hidden rounded-2xl border border-violet-400/20 bg-gradient-to-br from-violet-600/15 via-fuchsia-600/5 to-transparent p-6 sm:p-7"
              >
                <div className="absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-violet-500 to-fuchsia-500" />
                <Quote className="h-7 w-7 text-violet-400/60" />
                <blockquote className={`${display.className} mt-3 text-lg font-semibold leading-snug sm:text-xl`}>
                  I want to just leave a legacy for my daughter to live by.
                </blockquote>
                <figcaption className="mt-4 text-sm leading-relaxed text-white/60 sm:text-base">
                  That philosophy drives everything he does: leaving a stamp on the world as a mogul artist who spreads
                  light and positivity through every note.
                </figcaption>
              </motion.figure>

              <motion.p variants={fadeUp} className="mt-8 text-base leading-relaxed text-white/75 sm:text-lg">
                His music gives people the motivation to achieve what they want from life: a beacon of hope, and proof
                of what purpose-driven artistry can do.
              </motion.p>

              {/* Core values */}
              <motion.div variants={fadeUp} className="mt-9">
                <p className={`${display.className} text-[11px] font-semibold uppercase tracking-[0.25em] text-violet-300`}>
                  Core Values
                </p>
                <ul className="mt-4 flex flex-wrap gap-2.5">
                  {VALUES.map((v) => (
                    <li
                      key={v}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-4 py-2 text-sm text-white/80 transition-colors duration-300 hover:border-violet-400/40 hover:bg-violet-500/10 hover:text-white"
                    >
                      {v}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </motion.div>
          </div>

          {/* ---------- Stats ---------- */}
          <motion.ul
            {...inView}
            variants={stagger}
            className="mt-20 grid grid-cols-2 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] lg:mt-24 lg:grid-cols-4"
          >
            {STATS.map((s, i) => (
              <motion.li
                key={s.label}
                variants={fadeUp}
                className={`group relative p-6 transition-colors duration-300 hover:bg-violet-500/[0.06] sm:p-8
                  ${i % 2 === 1 ? "border-l border-white/10" : ""}
                  ${i >= 2 ? "border-t border-white/10 lg:border-t-0" : ""}
                  ${i === 2 ? "lg:border-l" : ""}`}
              >
                <s.icon className="h-5 w-5 text-violet-400" />
                <p
                  className={`${display.className} mt-4 bg-gradient-to-r from-white to-violet-200 bg-clip-text text-3xl font-black text-transparent sm:text-4xl lg:text-5xl`}
                >
                  {s.value}
                </p>
                <p className="mt-1.5 text-sm text-white/55">{s.label}</p>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </section>

      {/* ================= MUSIC (replaces Journey Captured) ================= */}
      <MusicSection />

      {/* ================= CTA ================= */}
      <section className={`${body.className} bg-[#0b0910] px-5 pb-20 text-white sm:px-8 sm:pb-28 lg:px-12`}>
        <motion.div
          {...inView}
          variants={fadeUp}
          className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-700/30 via-[#14101d] to-fuchsia-700/20 px-6 py-14 text-center sm:px-12 sm:py-20"
        >
          <div aria-hidden className="absolute -top-24 left-1/2 h-64 w-[40rem] -translate-x-1/2 rounded-full bg-violet-500/25 blur-[100px]" />
          <div className="relative">
            <Sparkles className="mx-auto h-9 w-9 text-violet-300" />
            <h3 className={`${display.className} mt-5 text-[clamp(1.75rem,6vw,3.25rem)] font-black leading-tight tracking-tight`}>
              Experience the Legacy
            </h3>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-white/70 sm:text-lg">
              Join Robert Bernard on his journey of artistic excellence and positive impact. Music that inspires,
              motivates and transforms.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <a
                href={YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                className={`${display.className} inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-4 text-sm font-semibold uppercase tracking-wider shadow-[0_10px_40px_-8px_rgba(139,92,246,0.7)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400`}
              >
                <Music className="h-4 w-4" />
                Listen Now
              </a>
              <a
                href="/about"
                className="group inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:border-white/50 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Learn More
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  );
}