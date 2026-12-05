"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { Unbounded, DM_Sans } from "next/font/google";
import { Play, ExternalLink, Disc3, Youtube, BellRing } from "lucide-react";
import { pauseSiteAudio } from "./SiteAudio";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

const ARTIST = "Yung Ravage";
const CHANNEL_URL = "https://www.youtube.com/channel/UCNKynbHhfQq58XWygZAfQlQ";

const SONGS = [
  { id: "pBUWq_5Lwck", title: "Posed 2B" },
  { id: "x8H3dqxEBcY", title: "Hold It Down" },
  { id: "I-hvOQC3ZAY", title: "Scruggle" },
  { id: "Zjj1S9Sayvk", title: "Optxons" },
  { id: "rRtp1V9-LWs", title: "Tango" },
  { id: "wafY10SVFYw", title: "New Path (Woof)" },
];

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;
const embed = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`;

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.15 } } as const;

/** Small animated equalizer shown on the track that is currently selected */
function Equalizer({ color = "bg-fuchsia-400" }: { color?: string }) {
  return (
    <span className="flex h-3.5 items-end gap-[3px]" aria-hidden>
      {[0, 0.2, 0.4].map((d) => (
        <span
          key={d}
          className={`eq-bar w-[3px] rounded-full ${color}`}
          style={{ animationDelay: `${d}s` }}
        />
      ))}
    </span>
  );
}

export default function OutNowSection() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(false);

  // Starting this video pauses the site-wide background song
  useEffect(() => {
    if (playing) pauseSiteAudio();
  }, [playing]);
  const playerRef = useRef<HTMLDivElement>(null);
  const song = SONGS[active];

  const selectSong = (i: number) => {
    setActive(i);
    setPlaying(true);
    pauseSiteAudio();
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <section
      className={`${body.className} relative isolate overflow-hidden bg-[#0b0910] py-20 text-white sm:py-24 lg:py-32`}
    >
      {/* ---------- BACKGROUND ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 right-[-10%] h-[34rem] w-[34rem] rounded-full bg-violet-700/25 blur-[140px]" />
        <div className="absolute bottom-[-10rem] left-[-10%] h-[30rem] w-[30rem] rounded-full bg-fuchsia-600/15 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at top, black 20%, transparent 70%)",
            WebkitMaskImage: "radial-gradient(ellipse at top, black 20%, transparent 70%)",
          }}
        />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* ---------- HEADER ---------- */}
        <motion.div {...inView} variants={stagger} className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <motion.span
              variants={fadeUp}
              className={`${display.className} inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-300 sm:text-[11px]`}
            >
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-fuchsia-400" />
              Latest Releases
            </motion.span>

            <motion.h2
              variants={fadeUp}
              className={`${display.className} mt-5 text-[clamp(2.75rem,11vw,6.5rem)] font-black uppercase leading-[0.9] tracking-[-0.03em]`}
            >
              Out{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                Now.
              </span>
            </motion.h2>

            <motion.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-violet-100/65 sm:text-lg">
              The latest from Yung Ravage. Every track is a story of dedication, passion and purpose. Press play
              right here.
            </motion.p>
          </div>

          <motion.a
            variants={fadeUp}
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl border border-violet-400/30 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-violet-200 backdrop-blur-md transition-all duration-300 hover:border-violet-300/60 hover:bg-violet-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <Youtube className="h-4 w-4" />
            YouTube Channel
            <ExternalLink className="h-3.5 w-3.5 opacity-70" />
          </motion.a>
        </motion.div>

        {/* ---------- FEATURED PLAYER ---------- */}
        <motion.div
          {...inView}
          variants={fadeUp}
          ref={playerRef}
          className="mt-12 grid overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.01] shadow-[0_40px_120px_-40px_rgba(139,92,246,0.55)] sm:mt-14 lg:grid-cols-[1.6fr_1fr]"
        >
          {/* Video */}
          <div className="relative aspect-video bg-black">
            {playing ? (
              <iframe
                key={song.id}
                src={embed(song.id)}
                title={`${song.title} by ${ARTIST}`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute inset-0 h-full w-full"
              />
            ) : (
              <button
                type="button"
                onClick={() => setPlaying(true)}
                aria-label={`Play ${song.title}`}
                className="group absolute inset-0 h-full w-full"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={thumb(song.id)}
                  alt={`${song.title} cover`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />
                <span className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-[0_10px_40px_-5px_rgba(192,38,211,0.8)] transition-transform duration-300 group-hover:scale-110 sm:h-20 sm:w-20">
                  <span className="absolute inset-0 animate-ping rounded-full bg-fuchsia-500/30" />
                  <Play className="ml-1 h-7 w-7 fill-white text-white sm:h-8 sm:w-8" />
                </span>
              </button>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col justify-center p-6 sm:p-8 lg:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={song.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <p
                  className={`${display.className} flex items-center gap-2.5 text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-300 sm:text-[11px]`}
                >
                  {playing ? <Equalizer /> : <Disc3 className="h-3.5 w-3.5" />}
                  {playing ? "Now Playing" : active === 0 ? "Featured Release" : `Track ${String(active + 1).padStart(2, "0")}`}
                </p>
                <h3
                  className={`${display.className} mt-4 text-[clamp(1.75rem,5vw,2.75rem)] font-black leading-[1.05] tracking-tight`}
                >
                  {song.title}
                </h3>
                <p className="mt-2 text-base text-violet-300/80">{ARTIST}</p>
              </motion.div>
            </AnimatePresence>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <button
                type="button"
                onClick={() => setPlaying(true)}
                className={`${display.className} inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-3.5 text-xs font-semibold uppercase tracking-wider shadow-[0_10px_40px_-10px_rgba(139,92,246,0.8)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400`}
              >
                <Play className="h-4 w-4 fill-white" />
                Play Here
              </button>
              <a
                href={watch(song.id)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold transition-all duration-300 hover:border-white/40 hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              >
                Watch on YouTube
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* ---------- TRACK LIST ---------- */}
        <div className="mt-16 flex items-center justify-between sm:mt-20">
          <h3 className={`${display.className} text-lg font-bold sm:text-xl`}>All Tracks</h3>
          <span className="text-sm text-white/45">{SONGS.length} releases</span>
        </div>

        <motion.ul
          {...inView}
          variants={stagger}
          className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3"
        >
          {SONGS.map((s, i) => {
            const isActive = i === active;
            return (
              <motion.li key={s.id} variants={fadeUp}>
                <button
                  type="button"
                  onClick={() => selectSong(i)}
                  aria-label={`Play ${s.title}`}
                  className={`group relative flex w-full flex-row items-center gap-4 rounded-2xl border p-3 text-left transition-all duration-500 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:flex-col sm:items-stretch sm:gap-0 sm:hover:-translate-y-1.5
                    ${
                      isActive
                        ? "border-violet-400/50 bg-gradient-to-b from-violet-500/15 to-fuchsia-500/5 shadow-[0_20px_60px_-25px_rgba(139,92,246,0.7)]"
                        : "border-white/[0.07] bg-gradient-to-b from-white/[0.06] to-white/[0.02] hover:border-violet-400/40 hover:shadow-[0_20px_60px_-20px_rgba(139,92,246,0.5)]"
                    }`}
                >
                  {/* Thumbnail: square on mobile, 16:9 on larger screens */}
                  <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-[#16121f] min-[400px]:w-28 sm:aspect-video sm:w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={thumb(s.id)}
                      alt={`${s.title} cover`}
                      loading="lazy"
                      className="h-full w-full scale-[1.36] object-cover transition-transform duration-700 group-hover:scale-[1.46] sm:scale-100 sm:group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

                    <span
                      className={`${display.className} absolute left-2.5 top-2.5 hidden rounded-md bg-black/50 px-2 py-1 text-[10px] font-semibold tracking-widest text-white/80 backdrop-blur-md sm:block`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    <span
                      className={`absolute bottom-1.5 right-1.5 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-[0_8px_24px_-4px_rgba(192,38,211,0.7)] transition-all duration-500 sm:bottom-2.5 sm:right-2.5 sm:h-11 sm:w-11
                        ${isActive ? "" : "md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"}`}
                    >
                      {isActive && playing ? (
                        <Equalizer color="bg-white" />
                      ) : (
                        <Play className="ml-0.5 h-4 w-4 fill-white text-white" />
                      )}
                    </span>
                  </div>

                  {/* Meta */}
                  <div className="flex min-w-0 flex-1 flex-col justify-center pr-1 sm:px-1 sm:pb-1 sm:pt-4">
                    <h4
                      className={`${display.className} line-clamp-2 text-base font-semibold leading-snug tracking-tight sm:line-clamp-1 ${
                        isActive ? "text-fuchsia-200" : "text-white"
                      }`}
                    >
                      {s.title}
                    </h4>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <p className="truncate text-sm text-violet-300/80">{ARTIST}</p>
                      <Youtube
                        aria-hidden
                        className="h-4 w-4 shrink-0 text-white/35 transition-colors duration-300 group-hover:text-[#ff0033]"
                      />
                    </div>
                  </div>
                </button>
              </motion.li>
            );
          })}
        </motion.ul>

        {/* ---------- CTA ---------- */}
        <motion.div
          {...inView}
          variants={fadeUp}
          className="relative mt-20 overflow-hidden rounded-3xl border border-violet-400/25 bg-gradient-to-br from-violet-700/30 via-[#14101d] to-fuchsia-700/20 px-6 py-12 text-center sm:mt-24 sm:px-12 sm:py-16"
        >
          <div aria-hidden className="absolute -top-24 left-1/2 h-60 w-[36rem] -translate-x-1/2 rounded-full bg-violet-500/25 blur-[100px]" />
          <div className="relative">
            <BellRing className="mx-auto h-8 w-8 text-violet-300" />
            <h3 className={`${display.className} mt-5 text-[clamp(1.6rem,5.5vw,2.75rem)] font-black leading-tight tracking-tight`}>
              More Music Coming Soon
            </h3>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              New tracks drop on YouTube first. Subscribe and turn on notifications so you&apos;re the first to hear them.
            </p>
            <a
              href={`${CHANNEL_URL}?sub_confirmation=1`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${display.className} mt-8 inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-4 text-sm font-semibold uppercase tracking-wider shadow-[0_10px_40px_-8px_rgba(139,92,246,0.7)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 sm:w-auto`}
            >
              <Youtube className="h-5 w-5" />
              Subscribe on YouTube
            </a>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes eqBounce { 0%,100% { height: 30%; } 50% { height: 100%; } }
        .eq-bar { height: 30%; animation: eqBounce .9s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .eq-bar { animation: none; height: 70%; } }
      `}</style>
    </section>
  );
}