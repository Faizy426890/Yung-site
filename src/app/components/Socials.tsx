"use client";

import type React from "react";
import { motion, type Variants } from "framer-motion";
import { Unbounded, DM_Sans } from "next/font/google";
import { ArrowUpRight, Instagram, Youtube, Play } from "lucide-react";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

/* ---------------- Brand icons ---------------- */
const SpotifyIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14C9.6 9.9 15 10.56 18.72 12.84c.36.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z" />
  </svg>
);
const SnapchatIcon = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
    <path d="M12 2.5c-3.2 0-5.5 2.4-5.5 5.6v2.1c-.6-.1-1.3-.3-1.7.1-.4.5.2 1.1 1.5 1.6-.4 1.4-1.9 3.2-3.8 3.7-.3.1-.4.5-.1.7.8.5 2 .5 2.4.8.2.3 0 1 .5 1.2.6.2 1.5-.2 2.6.1 1.2.3 2 1.6 4.1 1.6s2.9-1.3 4.1-1.6c1.1-.3 2 .1 2.6-.1.5-.2.3-.9.5-1.2.4-.3 1.6-.3 2.4-.8.3-.2.2-.6-.1-.7-1.9-.5-3.4-2.3-3.8-3.7 1.3-.5 1.9-1.1 1.5-1.6-.4-.4-1.1-.2-1.7-.1V8.1c0-3.2-2.3-5.6-5.5-5.6z" />
  </svg>
);

/* ---------------- CONTENT ---------------- */
// TODO: replace with the Spotify artist profile link (open.spotify.com/artist/...)
const SPOTIFY_URL = "https://open.spotify.com/search/Yung%20Ravage";

const LINKS = {
  instagram: "https://www.instagram.com/yung_ravage",
  youtube: "https://www.youtube.com/channel/UCNKynbHhfQq58XWygZAfQlQ",
  spotify: SPOTIFY_URL,
  snapchat: "https://www.snapchat.com/add/youngtana",
};

// Recent YouTube uploads shown inside the YouTube tile
const RECENT = ["KqSMfUG_Ee0", "pBUWq_5Lwck", "I-hvOQC3ZAY"];
/* ----------------------------------------- */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

/** Shared tile shell */
function Tile({
  href,
  label,
  className = "",
  style,
  children,
}: {
  href: string;
  label: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <motion.a
      variants={fadeUp}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      style={style}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[28px] p-5 transition-all duration-500 active:scale-[0.98] sm:p-7 sm:hover:-translate-y-1.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60 ${className}`}
    >
      <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/15 via-transparent to-transparent" />
      {children}
    </motion.a>
  );
}

/** Round arrow in the corner of every tile */
function Corner({ className }: { className: string }) {
  return (
    <span
      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-45 ${className}`}
    >
      <ArrowUpRight className="h-5 w-5" />
    </span>
  );
}

export default function SocialSection() {
  return (
    <section
      id="social"
      className={`${body.className} relative isolate overflow-hidden bg-[#0b0910] py-20 text-white sm:py-24 lg:py-32`}
    >
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-[#d62976]/15 blur-[130px]" />
        <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-[#1ed760]/10 blur-[130px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* ---------- Header ---------- */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between"
        >
          <div className="max-w-2xl">
            <motion.span
              variants={fadeUp}
              className={`${display.className} inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-[11px]`}
            >
              <span className="flex -space-x-1">
                {["#d62976", "#ff0000", "#1ed760", "#FFFC00"].map((c) => (
                  <span key={c} className="h-2 w-2 rounded-full ring-1 ring-[#0b0910]" style={{ background: c }} />
                ))}
              </span>
              Stay Connected
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className={`${display.className} mt-5 text-[clamp(2.4rem,9vw,5rem)] font-black leading-[0.95] tracking-[-0.03em]`}
            >
              Tap{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                In.
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">
              Daily drops, studio moments and every new release, first. Find Yung Ravage where you already are.
            </motion.p>
          </div>

          <motion.div variants={fadeUp} className="flex items-baseline gap-3">
            <span className={`${display.className} text-4xl font-black sm:text-5xl`}>312K+</span>
            <span className="text-xs font-semibold uppercase leading-tight tracking-[0.2em] text-white/50">
              Followers
              <br />
              across platforms
            </span>
          </motion.div>
        </motion.div>

        {/* ---------- Bento grid ---------- */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-12 grid grid-cols-2 gap-3 sm:mt-14 sm:gap-4 lg:grid-cols-4 lg:grid-rows-[repeat(2,minmax(230px,auto))]"
        >
          {/* INSTAGRAM: tall hero tile */}
          <Tile
            href={LINKS.instagram}
            label="Follow Yung Ravage on Instagram"
            className="col-span-2 min-h-[300px] text-white hover:shadow-[0_30px_80px_-20px_rgba(214,41,118,0.7)] lg:row-span-2 lg:min-h-0"
            style={{
              background:
                "radial-gradient(circle at 15% 110%, #feda75 0%, #fa7e1e 22%, #d62976 48%, #962fbf 72%, #4f5bd5 100%)",
            }}
          >
            <Instagram className="pointer-events-none absolute -bottom-16 -right-16 -z-10 h-72 w-72 rotate-[-12deg] text-white/15 transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110 lg:h-96 lg:w-96" />
            <div className="flex items-start justify-between">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 ring-1 ring-white/30 backdrop-blur-md">
                <Instagram className="h-7 w-7" />
              </span>
              <Corner className="bg-white text-[#d62976]" />
            </div>
            <div className="mt-auto pt-10">
              <p className="text-sm font-medium text-white/80">@yung_ravage</p>
              <h3 className={`${display.className} mt-1 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl`}>Instagram</h3>
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold ring-1 ring-white/30 backdrop-blur-md">
                  125K followers
                </span>
                <span className="rounded-full bg-white/20 px-3 py-1.5 text-xs font-bold ring-1 ring-white/30 backdrop-blur-md">
                  Stories & Reels daily
                </span>
              </div>
            </div>
          </Tile>

          {/* YOUTUBE: wide tile with recent uploads */}
          <Tile
            href={LINKS.youtube}
            label="Subscribe to Yung Ravage on YouTube"
            className="col-span-2 bg-gradient-to-br from-[#ff1a1a] via-[#ff0000] to-[#b80000] text-white hover:shadow-[0_30px_80px_-20px_rgba(255,0,0,0.65)]"
          >
            <Youtube className="pointer-events-none absolute -bottom-12 -right-10 -z-10 h-56 w-56 rotate-[-12deg] text-white/10 transition-transform duration-700 group-hover:rotate-0" />
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-[#ff0000]">
                  <Youtube className="h-6 w-6" />
                </span>
                <div>
                  <h3 className={`${display.className} text-xl font-black tracking-tight sm:text-2xl`}>YouTube</h3>
                  <p className="text-xs font-medium text-white/80 sm:text-sm">89K subscribers · 156 videos</p>
                </div>
              </div>
              <Corner className="bg-[#0f0f0f] text-white" />
            </div>

            {/* Recent uploads strip */}
            <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
              {RECENT.map((id) => (
                <div key={id} className="relative aspect-video overflow-hidden rounded-xl bg-black/30 ring-1 ring-white/20">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/20">
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white/90 sm:h-8 sm:w-8">
                      <Play className="ml-0.5 h-3 w-3 fill-[#ff0000] text-[#ff0000] sm:h-3.5 sm:w-3.5" />
                    </span>
                  </span>
                </div>
              ))}
            </div>
          </Tile>

          {/* SPOTIFY */}
          <Tile
            href={LINKS.spotify}
            label="Listen to Yung Ravage on Spotify"
            className="col-span-1 min-h-[210px] bg-[#121212] text-white ring-1 ring-white/10 hover:shadow-[0_30px_80px_-20px_rgba(30,215,96,0.55)]"
            style={{ backgroundImage: "radial-gradient(circle at 100% 0%, rgba(30,215,96,0.35), transparent 60%)" }}
          >
            <SpotifyIcon className="pointer-events-none absolute -bottom-10 -right-10 -z-10 h-40 w-40 text-[#1ed760]/10 transition-transform duration-700 group-hover:scale-110" />
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#1ed760] text-black sm:h-12 sm:w-12">
                <SpotifyIcon className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <Corner className="hidden bg-[#1ed760] text-black sm:flex" />
            </div>
            <div className="mt-auto pt-6">
              <h3 className={`${display.className} text-lg font-black tracking-tight sm:text-2xl`}>Spotify</h3>
              <p className="mt-1 text-xs text-white/60 sm:text-sm">Stream every release</p>
              {/* Animated equalizer */}
              <div className="mt-3 flex h-4 items-end gap-[3px]" aria-hidden>
                {[0, 0.15, 0.3, 0.45, 0.6].map((d) => (
                  <span key={d} className="social-eq w-[3px] rounded-full bg-[#1ed760]" style={{ animationDelay: `${d}s` }} />
                ))}
              </div>
            </div>
          </Tile>

          {/* SNAPCHAT */}
          <Tile
            href={LINKS.snapchat}
            label="Add Yung Ravage on Snapchat"
            className="col-span-1 min-h-[210px] bg-[#FFFC00] text-black hover:shadow-[0_30px_80px_-20px_rgba(255,252,0,0.5)]"
          >
            <SnapchatIcon className="pointer-events-none absolute -bottom-10 -right-8 -z-10 h-40 w-40 rotate-[-12deg] text-black/10 transition-transform duration-700 group-hover:rotate-0" />
            <div className="flex items-start justify-between">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-black text-[#FFFC00] sm:h-12 sm:w-12">
                <SnapchatIcon className="h-6 w-6 sm:h-7 sm:w-7" />
              </span>
              <Corner className="hidden bg-black text-[#FFFC00] sm:flex" />
            </div>
            <div className="mt-auto pt-6">
              <h3 className={`${display.className} text-lg font-black tracking-tight sm:text-2xl`}>Snapchat</h3>
              <p className="mt-1 text-xs font-medium text-black/70 sm:text-sm">youngtana · 98K</p>
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-black/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-black" />
                Story active
              </span>
            </div>
          </Tile>
        </motion.div>
      </div>

      <style>{`
        @keyframes socialEq { 0%,100% { height: 25%; } 50% { height: 100%; } }
        .social-eq { height: 25%; animation: socialEq .9s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .social-eq { animation: none; height: 60%; } }
      `}</style>
    </section>
  );
}