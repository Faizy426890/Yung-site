"use client";

import { motion } from "framer-motion";
import { Unbounded, DM_Sans } from "next/font/google";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

const ARTIST = "Yung Ravage";
const CHANNEL_URL = "https://www.youtube.com/channel/UCNKynbHhfQq58XWygZAfQlQ";

const TRACKS = [
  { title: "Posed 2B", id: "pBUWq_5Lwck" },
  { title: "Hold It Down", id: "x8H3dqxEBcY" },
  { title: "Scruggle", id: "I-hvOQC3ZAY" },
  { title: "Optxons", id: "Zjj1S9Sayvk" },
  { title: "Tango", id: "rRtp1V9-LWs" },
  { title: "New Path (Woof)", id: "wafY10SVFYw" },
];

const thumb = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
const watch = (id: string) => `https://www.youtube.com/watch?v=${id}`;

export default function MusicSection() {
  return (
    <section
      id="music"
      className={`${body.className} relative isolate overflow-hidden bg-[#0b0910] py-20 text-white sm:py-24 lg:py-32`}
    >
      {/* ---------- BACKGROUND ---------- */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-[-10%] h-[32rem] w-[32rem] rounded-full bg-violet-700/20 blur-[140px]" />
        <div className="absolute bottom-[-12rem] right-[-10%] h-[34rem] w-[34rem] rounded-full bg-fuchsia-600/15 blur-[140px]" />
        <div
          className="absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.6) 1px, transparent 1px)",
            backgroundSize: "64px 64px",
            maskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
            WebkitMaskImage: "radial-gradient(ellipse at center, black 30%, transparent 75%)",
          }}
        />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* ---------- HEADER ---------- */}
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span
              className={`${display.className} inline-flex items-center gap-2 rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-violet-300 sm:text-[11px]`}
            >
              <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 fill-none stroke-current" strokeWidth={2} aria-hidden>
                <path d="M3 18v-6a9 9 0 0 1 18 0v6" />
                <path d="M21 19a2 2 0 0 1-2 2h-1v-6h3zM3 19a2 2 0 0 0 2 2h1v-6H3z" />
              </svg>
              The Catalog
            </span>

            <h2
              className={`${display.className} mt-5 text-[clamp(2.5rem,9vw,5rem)] font-black leading-[0.95] tracking-[-0.03em]`}
            >
              The{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                Music.
              </span>
            </h2>

            <p className="mt-5 text-base leading-relaxed text-violet-100/65 sm:text-lg">
              Six tracks. Each one a chapter from Atlanta to Detroit, written to spread light and push
              you toward what you want from life.
            </p>
          </div>

          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex w-fit shrink-0 items-center gap-2.5 rounded-xl border border-violet-400/30 bg-white/[0.03] px-5 py-3 text-sm font-semibold text-violet-200 backdrop-blur-md transition-all duration-300 hover:border-violet-300/60 hover:bg-violet-500/10 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            Full Catalog
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 fill-none stroke-current transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden
            >
              <path d="M7 17 17 7M8 7h9v9" />
            </svg>
          </a>
        </div>

        {/* ---------- TRACK GRID ---------- */}
        <ul className="mt-12 grid grid-cols-1 gap-3 sm:mt-14 sm:grid-cols-3 sm:gap-5 xl:grid-cols-6">
          {TRACKS.map((t, i) => (
            <motion.li
              key={t.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <a
                href={watch(t.id)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Play ${t.title} by ${ARTIST} on YouTube`}
                className="group relative flex h-full flex-row items-center gap-4 rounded-2xl border border-white/[0.07] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-3 transition-all duration-500 active:scale-[0.98] sm:flex-col sm:items-stretch sm:gap-0 sm:hover:-translate-y-1.5 hover:border-violet-400/40 hover:shadow-[0_20px_60px_-20px_rgba(139,92,246,0.55)] focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 sm:p-3"
              >
                {/* Cover */}
                <div className="relative aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-[#16121f] min-[400px]:w-28 sm:w-full">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={thumb(t.id)}
                    alt={`${t.title} cover`}
                    loading="lazy"
                    /* scale crops YouTube's black letterbox bars */
                    className="h-full w-full scale-[1.36] object-cover transition-transform duration-700 group-hover:scale-[1.46]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-black/20 opacity-80 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Track number */}
                  <span
                    className={`${display.className} absolute left-2.5 top-2.5 hidden rounded-md sm:block bg-black/50 px-2 py-1 text-[9px] font-semibold tracking-widest text-white/80 backdrop-blur-md sm:text-[10px]`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Play button: always visible on touch, slides in on hover for desktop */}
                  <span className="absolute bottom-1.5 right-1.5 flex h-9 w-9 items-center sm:bottom-2.5 sm:right-2.5 sm:h-10 sm:w-10 justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-[0_8px_24px_-4px_rgba(192,38,211,0.7)] transition-all duration-500 md:h-12 md:w-12 md:translate-y-3 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                    <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4 fill-white md:h-5 md:w-5" aria-hidden>
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </div>

                {/* Meta */}
                <div className="flex min-w-0 flex-1 flex-col justify-center pr-1 sm:px-1 sm:pb-1 sm:pt-4">
                  <h3
                    className={`${display.className} line-clamp-2 text-base font-semibold leading-snug tracking-tight text-white sm:line-clamp-1 sm:text-sm lg:text-base`}
                  >
                    {t.title}
                  </h3>
                  <div className="mt-1.5 flex items-center justify-between gap-2">
                    <p className="truncate text-sm text-violet-300/80">{ARTIST}</p>
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-white/30 transition-colors duration-300 group-hover:fill-[#ff0033]" aria-hidden>
                      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
                    </svg>
                  </div>
                </div>
              </a>
            </motion.li>
          ))}
        </ul>

        {/* ---------- FOOTER STRIP ---------- */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
          <p className="text-sm text-white/50">
            New music drops on YouTube first.{" "}
            <span className="text-white/80">Subscribe so you never miss a release.</span>
          </p>
          <a
            href={`${CHANNEL_URL}?sub_confirmation=1`}
            target="_blank"
            rel="noopener noreferrer"
            className={`${display.className} inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-xs font-semibold uppercase tracking-wider shadow-[0_10px_40px_-10px_rgba(139,92,246,0.8)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400`}
          >
            Subscribe on YouTube
          </a>
        </div>
      </div>
    </section>
  );
}