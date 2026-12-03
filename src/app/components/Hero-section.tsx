"use client";

import { Unbounded, DM_Sans } from "next/font/google";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

const COVER =
  "https://res.cloudinary.com/fhf2q5rw/image/upload/v1796260516/WhatsApp_Image_2026-12-03_at_06.02.20.jpg";

// TODO: replace with Yung Ravage's Spotify artist profile link (open.spotify.com/artist/...)
const SPOTIFY_URL = "https://open.spotify.com/search/Yung%20Ravage";

const HIGHLIGHTS = [
  { tag: "#01", label: "127 Shows" },
  { tag: "#02", label: "2.5M Views" },
  { tag: "#03", label: "Detroit • Atlanta" },
  { tag: "#04", label: "Live Bookings" },
];

const TICKER = [
  "YUNG RAVAGE",
  "OWN THE STAGE",
  "RHYTHM IN EVERY BAR",
  "BORN IN ATLANTA · RAISED IN DETROIT",
  "BOOK FOR A SHOW",
  "STREAM ON SPOTIFY",
  "50K+ FANS WORLDWIDE",
];

export default function HeroSection() {
  return (
    <section
      className={`${body.className} relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#0b0910] text-white`}
    >
      {/* ---------- COVER PHOTO ---------- */}
      <div className="absolute inset-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={COVER}
          alt="Yung Ravage performing"
          className="hero-zoom h-full w-full object-cover object-[65%_center] md:object-center"
          fetchPriority="high"
        />

        {/* Purple colour wash, like the reference */}
        <div className="absolute inset-0 bg-[#1a0f2e]/45 mix-blend-multiply" />

        {/* Left fade: keeps the name readable on desktop */}
        <div className="absolute inset-0 hidden bg-gradient-to-r from-[#0b0910] via-[#0b0910]/60 to-transparent md:block" />

        {/* Bottom fade: stronger on mobile, where all text sits over the photo */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0b0910] via-[#0b0910]/75 to-transparent md:via-[#0b0910]/40" />

        {/* Top fade for the navbar */}
        <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#0b0910]/80 to-transparent" />

        {/* Soft glow accent */}
        <div className="absolute -bottom-40 left-1/2 h-[28rem] w-[60rem] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
      </div>

      {/* ---------- MAIN CONTENT ---------- */}
      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-8 pt-28 sm:px-8 md:pb-10 lg:px-12">
        {/* Live badge */}
        <div className="hero-fade mb-6 inline-flex w-fit items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 backdrop-blur-md [animation-delay:0ms]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-300">Live</span>
          <span className="h-3 w-px bg-white/25" />
          <span className="text-xs font-medium text-white/80 sm:text-sm">50K+ Fans Worldwide</span>
        </div>

        <div className="grid items-end gap-8 lg:grid-cols-[1.15fr_1fr] lg:gap-14">
          {/* Left: name */}
          <div className="hero-fade [animation-delay:120ms]">
            <p className="mb-2 text-sm text-white/60 sm:text-base">Hey, I&apos;m</p>
            <h1
              className={`${display.className} font-black uppercase leading-[0.88] tracking-[-0.03em] text-[clamp(3.25rem,15vw,8.5rem)]`}
            >
              <span className="block text-white">Yung</span>
              <span className="block bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 bg-clip-text pb-2 text-transparent">
                Ravage.
              </span>
            </h1>
            <p className="mt-3 text-xs font-medium uppercase tracking-[0.25em] text-white/50 sm:text-sm">
              Robert Bernard Lincoln II
            </p>
          </div>

          {/* Right: tagline, bio, buttons */}
          <div className="hero-fade max-w-xl [animation-delay:240ms]">
            <h2
              className={`${display.className} text-xl font-extrabold leading-tight sm:text-2xl lg:text-[1.9rem]`}
            >
              Own the stage. Rhythm in every bar.
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-violet-100/70 sm:text-base">
              Born in Atlanta, raised in Detroit. Building a legacy for my daughter and a stamp on the
              world as a mogul artist, spreading light, positivity and the motivation to go get what
              you want from life.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a
                href="#contact"
                onClick={(e) => {
                  const target = document.getElementById("contact");
                  if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: "smooth", block: "start" });
                  }
                }}
                className={`${display.className} group inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-4 text-sm font-semibold uppercase tracking-wider shadow-[0_10px_40px_-8px_rgba(139,92,246,0.7)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_14px_50px_-6px_rgba(192,38,211,0.8)] focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0910]`}
              >
                Book for a Show
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </a>
              <a
                href={SPOTIFY_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 bg-white/5 px-7 py-4 text-sm font-semibold backdrop-blur-md transition-all duration-300 hover:border-[#1ed760]/60 hover:bg-[#1ed760]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1ed760]/60"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5 fill-[#1ed760]" aria-hidden="true">
                  <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.52 17.34c-.24.36-.66.48-1.02.24-2.82-1.74-6.36-2.1-10.56-1.14-.42.12-.78-.18-.9-.54-.12-.42.18-.78.54-.9 4.56-1.02 8.52-.6 11.64 1.32.42.18.48.66.3 1.02zm1.44-3.3c-.3.42-.84.6-1.26.3-3.24-1.98-8.16-2.58-11.94-1.38-.48.12-1.02-.12-1.14-.6-.12-.48.12-1.02.6-1.14C9.6 9.9 15 10.56 18.72 12.84c.36.18.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.3c-.6.18-1.2-.18-1.38-.72-.18-.6.18-1.2.72-1.38 4.26-1.26 11.28-1.02 15.72 1.62.54.3.72 1.02.42 1.56-.3.42-1.02.6-1.56.3z" />
                </svg>
                Listen on Spotify
              </a>
            </div>
          </div>
        </div>

        {/* Highlights row */}
        <div className="hero-fade mt-10 border-t border-white/10 pt-6 [animation-delay:360ms] md:mt-14">
          <ul className="grid grid-cols-2 gap-x-6 gap-y-5 md:grid-cols-4 md:gap-0">
            {HIGHLIGHTS.map((h, i) => (
              <li
                key={h.tag}
                className={`md:px-6 ${i === 0 ? "md:pl-0" : "md:border-l md:border-white/10"}`}
              >
                <span className={`${display.className} text-[10px] font-semibold tracking-widest text-violet-400`}>
                  {h.tag}
                </span>
                <p className="mt-1 text-sm font-medium text-white/90 sm:text-base">{h.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* ---------- TICKER ---------- */}
      <div className="relative overflow-hidden bg-gradient-to-r from-violet-600 via-fuchsia-500 to-pink-500 py-3 sm:py-3.5">
        <div className="hero-marquee flex w-max">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center" aria-hidden={copy === 1}>
              {TICKER.map((item) => (
                <span
                  key={`${copy}-${item}`}
                  className={`${display.className} flex items-center whitespace-nowrap px-5 text-[11px] font-bold uppercase tracking-[0.15em] sm:text-sm`}
                >
                  {item}
                  <span className="ml-10 h-1.5 w-1.5 rounded-full bg-white/70" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ---------- ANIMATIONS ---------- */}
      <style>{`
        @keyframes heroMarquee { from { transform: translateX(0); } to { transform: translateX(-50%); } }
        @keyframes heroFade { from { opacity: 0; transform: translateY(24px); } to { opacity: 1; transform: none; } }
        @keyframes heroZoom { from { transform: scale(1.12); } to { transform: scale(1); } }
        .hero-marquee { animation: heroMarquee 35s linear infinite; }
        .hero-fade { opacity: 0; animation: heroFade 0.9s cubic-bezier(.2,.7,.2,1) forwards; }
        .hero-zoom { animation: heroZoom 2.2s cubic-bezier(.2,.7,.2,1) forwards; }
        @media (prefers-reduced-motion: reduce) {
          .hero-marquee, .hero-fade, .hero-zoom { animation: none; opacity: 1; transform: none; }
        }
      `}</style>
    </section>
  );
}