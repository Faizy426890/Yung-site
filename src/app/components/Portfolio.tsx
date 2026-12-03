"use client";

import { motion, type Variants } from "framer-motion";
import { Unbounded, DM_Sans, Mrs_Saint_Delafield } from "next/font/google";
import { ArrowUpRight, Instagram, Youtube, CalendarCheck2, Disc3 } from "lucide-react";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });
const script = Mrs_Saint_Delafield({ subsets: ["latin"], weight: "400", display: "swap" });

/* ------------------------------------------------------------------ */
/*  CONTENT: edit everything here                                    */
/* ------------------------------------------------------------------ */
const IMG = {
  cover:
    "https://www.shutterstock.com/shutterstock/videos/3400292143/thumb/7.jpg?ip=x480",
  thumbA:
    "https://res.cloudinary.com/diml90c1y/image/upload/v1758593360/WhatsApp_Image_2025-09-06_at_14.54.45_d7ff1500_pxyd7m.jpg",
  thumbB:
    "https://res.cloudinary.com/diml90c1y/image/upload/v1758593339/WhatsApp_Image_2025-09-06_at_14.54.44_2911c722_iiogdq.jpg",
  backCover:
    "https://res.cloudinary.com/diml90c1y/image/upload/v1758593349/WhatsApp_Image_2025-09-06_at_14.54.44_a12d514b_plg7wm.jpg",
};

const YOUTUBE = "https://www.youtube.com/channel/UCNKynbHhfQq58XWygZAfQlQ";
const INSTAGRAM = "https://www.instagram.com/yung_ravage";

const FACTS = [
  { k: "Artist", v: "Yung Ravage" },
  { k: "Real Name", v: "Robert Bernard Lincoln II" },
  { k: "Born", v: "Atlanta, Georgia" },
  { k: "Raised", v: "Detroit, Michigan" },
  { k: "Genre", v: "Hip-Hop / Rap" },
  { k: "On Stage", v: "127 shows and counting" },
];

const SIDE_A = [
  { no: "A1", title: "Posed 2B", id: "pBUWq_5Lwck" },
  { no: "A2", title: "Hold It Down", id: "x8H3dqxEBcY" },
  { no: "A3", title: "Scruggle", id: "I-hvOQC3ZAY" },
];
const SIDE_B = [
  { no: "B1", title: "Optxons", id: "Zjj1S9Sayvk" },
  { no: "B2", title: "Tango", id: "rRtp1V9-LWs" },
  { no: "B3", title: "New Path (Woof)", id: "wafY10SVFYw" },
];

const AVAILABLE_FOR = ["Live Shows", "Features", "Studio Sessions", "Brand Partnerships", "Festivals", "Interviews"];

/* Deterministic waveform heights (same on server + client → no hydration mismatch) */
const WAVE = Array.from({ length: 44 }, (_, i) =>
  Math.round(18 + Math.abs(Math.sin(i * 0.55) * Math.cos(i * 0.21)) * 82)
);

/* ------------------------------------------------------------------ */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 36 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.09 } } };
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.15 } } as const;

const sepia = "grayscale-[35%] sepia-[45%] contrast-[1.08] brightness-[0.92]";

function scrollToContact(e: React.MouseEvent) {
  const el = document.getElementById("contact");
  if (el) {
    e.preventDefault();
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function Waveform({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-[3px] ${className}`} aria-hidden>
      {WAVE.map((h, i) => (
        <span
          key={i}
          className="wave-bar block w-[2px] rounded-full bg-[#efe4d2]/80"
          style={{ height: `${h}%`, animationDelay: `${(i % 11) * 0.09}s` }}
        />
      ))}
    </div>
  );
}

export default function PortfolioSection() {
  return (
    <section
      id="portfolio"
      className={`${body.className} relative isolate overflow-hidden bg-[#0a0908] py-20 text-[#efe4d2] sm:py-24 lg:py-32`}
    >
      {/* Ambient light */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[36rem] w-[60rem] -translate-x-1/2 rounded-full bg-amber-900/15 blur-[160px]" />
        <div className="absolute bottom-0 right-[-10%] h-[28rem] w-[28rem] rounded-full bg-violet-800/15 blur-[140px]" />
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#efe4d2]/15 to-transparent" />
      </div>

      <div className="mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* ---------- Section label ---------- */}
        <motion.div {...inView} variants={stagger} className="mb-10 flex items-end justify-between gap-6 sm:mb-14">
          <motion.div variants={fadeUp}>
            <p className={`${display.className} text-[10px] font-semibold uppercase tracking-[0.35em] text-[#c9a46a] sm:text-[11px]`}>
              Electronic Press Kit · Vol. 01
            </p>
            <h2 className={`${display.className} mt-3 text-[clamp(1.6rem,5vw,2.5rem)] font-black uppercase tracking-tight`}>
              The Portfolio
            </h2>
          </motion.div>
          <motion.p variants={fadeUp} className="hidden max-w-xs text-right text-sm leading-relaxed text-[#efe4d2]/50 md:block">
            Everything promoters, venues and press need, on one page.
          </motion.p>
        </motion.div>

        {/* ================= THE SPREAD ================= */}
        <div className="grid gap-5 lg:grid-cols-2 lg:gap-6">
          {/* ---------- PAGE 1 · COVER ---------- */}
          <motion.article
            {...inView}
            variants={fadeUp}
            className="relative flex overflow-hidden rounded-2xl bg-[#0d0c0b] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-[#efe4d2]/10 lg:min-h-[760px]"
          >
            {/* Spine strip (desktop / tablet) */}
            <div className="relative hidden w-[30%] max-w-[170px] shrink-0 flex-col justify-between border-r border-[#efe4d2]/10 bg-[#0d0c0b] px-5 py-8 sm:flex">
              <div className="flex gap-3">
                <span
                  className={`${display.className} rotate-180 text-[clamp(3rem,6vw,4.75rem)] font-black uppercase leading-[0.85] tracking-tight [writing-mode:vertical-rl]`}
                >
                  Musical
                </span>
                <span
                  className={`${display.className} rotate-180 self-end text-lg font-semibold uppercase tracking-[0.3em] text-[#c9a46a] [writing-mode:vertical-rl]`}
                >
                  Portfolio
                </span>
              </div>

              <div>
                <Waveform className="h-24 w-full" />
                <div className="mt-6 grid gap-2.5">
                  {[IMG.thumbA, IMG.thumbB].map((src, i) => (
                    <div key={src} className="aspect-[4/3] overflow-hidden rounded-md ring-1 ring-[#efe4d2]/15">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={src} alt={`Yung Ravage press photo ${i + 1}`} loading="lazy" className={`h-full w-full object-cover ${sepia}`} />
                    </div>
                  ))}
                </div>
                <p className="mt-3 text-[11px] leading-snug text-[#efe4d2]/45">
                  Press photos available on request.
                </p>
              </div>
            </div>

            {/* Cover photo */}
            <div className="group relative min-h-[520px] flex-1 overflow-hidden sm:min-h-[640px]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={IMG.cover}
                alt="Yung Ravage"
                loading="lazy"
                className={`absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-105 ${sepia}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0c0b] via-[#0d0c0b]/20 to-[#0d0c0b]/40" />
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgba(201,164,106,0.25),transparent_60%)] mix-blend-soft-light" />

              {/* Mobile title (spine is hidden on phones) */}
              <div className="absolute inset-x-5 top-5 sm:hidden">
                <p className={`${display.className} text-[2.6rem] font-black uppercase leading-none tracking-tight`}>Musical</p>
                <p className={`${display.className} mt-1 text-xs font-semibold uppercase tracking-[0.4em] text-[#c9a46a]`}>
                  Portfolio
                </p>
              </div>

              {/* Issue tag */}
              <span className="absolute right-4 top-5 hidden rounded-full border border-[#efe4d2]/25 bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] backdrop-blur-md sm:inline-block">
                Detroit · ATL
              </span>

              {/* Signature */}
              <div className="absolute inset-x-5 bottom-20 sm:inset-x-8 sm:bottom-24">
                <p
                  className={`${script.className} -rotate-6 text-[clamp(4.5rem,14vw,8rem)] leading-none text-[#fbf5ea] drop-shadow-[0_6px_24px_rgba(0,0,0,0.6)]`}
                >
                  Yung Ravage
                </p>
              </div>

              {/* Mobile waveform strip */}
              <div className="absolute inset-x-5 bottom-5 sm:hidden">
                <Waveform className="h-10" />
              </div>

              {/* Caption */}
              <p className="absolute bottom-6 right-8 hidden max-w-[14rem] text-right text-xs leading-relaxed text-[#efe4d2]/60 sm:block">
                Own the stage. Rhythm in every bar.
              </p>
            </div>
          </motion.article>

          {/* ---------- PAGE 2 · ONE-SHEET (glass) ---------- */}
          <motion.article
            {...inView}
            variants={stagger}
            className="relative isolate flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.035] p-6 text-[#f4ede2] shadow-[0_50px_120px_-40px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.08)] backdrop-blur-2xl sm:p-9 lg:p-11"
          >
            {/* Glass lighting */}
            <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-violet-600/25 blur-[90px]" />
              <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-[#c9a46a]/20 blur-[100px]" />
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.07] via-transparent to-transparent" />
              <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
              <div
                className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
                style={{
                  backgroundImage:
                    "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
                }}
              />
            </div>

            <div className="relative">
              <motion.div variants={fadeUp} className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className={`${display.className} text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c9a46a]`}>
                  One-Sheet
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/40">p. 02</span>
              </motion.div>

              {/* The Sound */}
              <motion.h3
                variants={fadeUp}
                className={`${display.className} mt-7 text-[clamp(2rem,6vw,3.25rem)] font-black uppercase leading-[0.92] tracking-[-0.03em]`}
              >
                <span className="bg-gradient-to-b from-white to-white/70 bg-clip-text text-transparent">The Sound</span>
                <span className="text-fuchsia-400">.</span>
              </motion.h3>
              <motion.p variants={fadeUp} className="mt-4 max-w-lg text-[15px] leading-relaxed text-white/65 sm:text-base">
                Atlanta roots, Detroit grit. Hip-hop with a message: every record is built to leave a legacy and
                hand the listener the motivation to go get it.
              </motion.p>

              {/* Fact sheet: glass tiles */}
              <motion.dl variants={fadeUp} className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-3">
                {FACTS.map((f) => (
                  <div
                    key={f.k}
                    className="rounded-xl border border-white/[0.08] bg-white/[0.04] px-4 py-3.5 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-md transition-colors duration-300 hover:border-violet-400/30 hover:bg-white/[0.07]"
                  >
                    <dt className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#c9a46a]/90">{f.k}</dt>
                    <dd className="mt-1 text-sm font-semibold leading-snug text-white sm:text-[15px]">{f.v}</dd>
                  </div>
                ))}
              </motion.dl>

              {/* Tracklist, vinyl-style */}
              <motion.div variants={fadeUp} className="mt-9">
                <div className="flex items-center gap-2 text-white/90">
                  <Disc3 className="h-4 w-4 animate-[spin_6s_linear_infinite] text-violet-300" />
                  <h4 className={`${display.className} text-[11px] font-semibold uppercase tracking-[0.3em]`}>Selected Works</h4>
                </div>

                <div className="mt-4 grid gap-x-8 sm:grid-cols-2">
                  {[
                    { side: "Side A", items: SIDE_A },
                    { side: "Side B", items: SIDE_B },
                  ].map((col) => (
                    <div key={col.side}>
                      <p className="mb-1 mt-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/35 sm:mt-0">{col.side}</p>
                      <ul>
                        {col.items.map((t) => (
                          <li key={t.id}>
                            <a
                              href={`https://www.youtube.com/watch?v=${t.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group -mx-2 flex items-center gap-3 rounded-lg border-b border-white/[0.07] px-2 py-3 transition-all duration-300 hover:bg-white/[0.05] focus:outline-none focus-visible:bg-white/[0.05]"
                            >
                              <span className={`${display.className} w-6 text-[11px] font-bold text-white/35 transition-colors group-hover:text-fuchsia-300`}>
                                {t.no}
                              </span>
                              <span className="flex-1 truncate text-[15px] font-semibold text-white/90 group-hover:text-white">{t.title}</span>
                              <ArrowUpRight className="h-4 w-4 text-fuchsia-300 opacity-40 transition-all duration-300 group-hover:translate-x-0.5 group-hover:opacity-100 sm:opacity-0" />
                            </a>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* Available for */}
              <motion.div variants={fadeUp} className="mt-9">
                <h4 className={`${display.className} text-[11px] font-semibold uppercase tracking-[0.3em] text-white/90`}>Available For</h4>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {AVAILABLE_FOR.map((a) => (
                    <li
                      key={a}
                      className="rounded-full border border-white/15 bg-white/[0.04] px-3.5 py-1.5 text-[13px] font-medium text-white/80 backdrop-blur-md transition-colors duration-300 hover:border-violet-400/40 hover:text-white"
                    >
                      {a}
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>

            {/* CTA pinned to bottom of the page */}
            <motion.div variants={fadeUp} className="relative mt-10 flex flex-col gap-3 sm:flex-row lg:mt-auto lg:pt-10">
              <a
                href="#contact"
                onClick={scrollToContact}
                className={`${display.className} inline-flex flex-1 items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-4 text-xs font-semibold uppercase tracking-wider text-white shadow-[0_10px_40px_-10px_rgba(139,92,246,0.8)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400`}
              >
                <CalendarCheck2 className="h-4 w-4" />
                Book Yung Ravage
              </a>
              <a
                href={YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/[0.04] px-6 py-4 text-sm font-semibold text-white backdrop-blur-md transition-all duration-300 hover:border-white/40 hover:bg-white/[0.08] focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
              >
                Hear the Work
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </motion.div>
          </motion.article>
        </div>

        {/* ================= BACK COVER ================= */}
        <motion.div
          {...inView}
          variants={fadeUp}
          className="relative mt-5 overflow-hidden rounded-2xl ring-1 ring-[#efe4d2]/10 lg:mt-6"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={IMG.backCover} alt="" aria-hidden loading="lazy" className={`absolute inset-0 h-full w-full object-cover ${sepia}`} />
          <div className="absolute inset-0 bg-gradient-to-r from-[#0a0908] via-[#0a0908]/90 to-[#0a0908]/70" />

          <div className="relative grid gap-8 px-6 py-9 sm:grid-cols-2 sm:px-9 lg:grid-cols-[1fr_1fr_1fr_auto] lg:items-center lg:gap-10 lg:px-11">
            <div>
              <p className={`${display.className} text-sm font-bold`}>Visit more works</p>
              <a
                href={YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm text-[#efe4d2]/65 transition-colors hover:text-white"
              >
                <Youtube className="h-4 w-4 text-[#ff0033]" />
                YouTube · Official Channel
              </a>
            </div>

            <div>
              <p className={`${display.className} text-sm font-bold`}>Follow</p>
              <a
                href={INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 text-sm text-[#efe4d2]/65 transition-colors hover:text-white"
              >
                <Instagram className="h-4 w-4 text-[#e1306c]" />
                @yung_ravage
              </a>
            </div>

            <div>
              <p className={`${display.className} text-sm font-bold`}>Bookings & Press</p>
              <a
                href="#contact"
                onClick={scrollToContact}
                className="mt-2 inline-flex items-center gap-2 text-sm text-[#efe4d2]/65 transition-colors hover:text-white"
              >
                <CalendarCheck2 className="h-4 w-4 text-[#c9a46a]" />
                Send an inquiry
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* QR → YouTube channel (desktop; phones are already on the device) */}
            <div className="hidden items-center gap-3 lg:flex">
              <div className="rounded-lg bg-[#f3ebdd] p-2">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=160x160&margin=0&color=15120f&bgcolor=f3ebdd&data=${encodeURIComponent(YOUTUBE)}`}
                  alt="QR code to Yung Ravage's YouTube channel"
                  loading="lazy"
                  className="h-20 w-20"
                />
              </div>
              <span className="text-[10px] font-semibold uppercase leading-tight tracking-[0.2em] text-[#efe4d2]/50">
                Scan
                <br />
                to listen
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes waveBar { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(.45); } }
        .wave-bar { transform-origin: center; animation: waveBar 1.6s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .wave-bar { animation: none; } }
      `}</style>
    </section>
  );
}