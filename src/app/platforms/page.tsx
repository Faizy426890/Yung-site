"use client";

import type React from "react";
import { motion, type Variants } from "framer-motion";
import { Unbounded, DM_Sans } from "next/font/google";
import { ArrowUpRight, Instagram, Youtube } from "lucide-react";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

/* ---------------- Brand icons lucide doesn't ship ---------------- */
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

/* ---------------- CONTENT: edit numbers & links here ---------------- */
type Platform = {
  name: string;
  handle: string;
  url: string;
  cta: string;
  tagline: string;
  status: string;
  stats: { value: string; label: string }[];
  Icon: (p: { className?: string }) => React.ReactElement;
  theme: {
    card: string; // card background
    style?: React.CSSProperties; // for gradients Tailwind can't express
    text: string; // main text colour
    muted: string; // secondary text
    badge: string; // icon tile
    pill: string; // status pill
    button: string; // CTA
    divider: string;
    glow: string; // hover shadow
    watermark: string;
  };
};

// TODO: replace with the Spotify artist profile link (open.spotify.com/artist/...)
const SPOTIFY_URL = "https://open.spotify.com/search/Yung%20Ravage";

const PLATFORMS: Platform[] = [
  {
    name: "Instagram",
    handle: "@yung_ravage",
    url: "https://www.instagram.com/yung_ravage",
    cta: "Follow",
    tagline: "Latest stories & reels",
    status: "Daily Posts",
    stats: [
      { value: "125K", label: "Followers" },
      { value: "2.1K", label: "Posts" },
    ],
    Icon: ({ className }) => <Instagram className={className} />,
    theme: {
      card: "",
      style: {
        background:
          "radial-gradient(circle at 15% 110%, #feda75 0%, #fa7e1e 22%, #d62976 48%, #962fbf 72%, #4f5bd5 100%)",
      },
      text: "text-white",
      muted: "text-white/80",
      badge: "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-md",
      pill: "bg-white/20 text-white ring-1 ring-white/30 backdrop-blur-md",
      button: "bg-white text-[#d62976] hover:bg-white/90",
      divider: "border-white/25",
      glow: "hover:shadow-[0_30px_80px_-20px_rgba(214,41,118,0.7)]",
      watermark: "text-white/15",
    },
  },
  {
    name: "YouTube",
    handle: "Yung Ravage",
    url: "https://www.youtube.com/channel/UCNKynbHhfQq58XWygZAfQlQ",
    cta: "Subscribe",
    tagline: "Music videos & content",
    status: "New Uploads",
    stats: [
      { value: "89K", label: "Subscribers" },
      { value: "156", label: "Videos" },
    ],
    Icon: ({ className }) => <Youtube className={className} />,
    theme: {
      card: "bg-gradient-to-br from-[#ff1a1a] via-[#ff0000] to-[#b80000]",
      text: "text-white",
      muted: "text-white/80",
      badge: "bg-white text-[#ff0000]",
      pill: "bg-black/25 text-white ring-1 ring-white/25",
      button: "bg-[#0f0f0f] text-white hover:bg-black",
      divider: "border-white/25",
      glow: "hover:shadow-[0_30px_80px_-20px_rgba(255,0,0,0.65)]",
      watermark: "text-white/15",
    },
  },
  {
    name: "Spotify",
    handle: "Yung Ravage",
    url: SPOTIFY_URL,
    cta: "Listen",
    tagline: "Stream every release",
    status: "Out Now",
    stats: [
      { value: "All", label: "Releases" },
      { value: "24/7", label: "Streaming" },
    ],
    Icon: SpotifyIcon,
    theme: {
      card: "bg-[#121212] ring-1 ring-white/10",
      style: { backgroundImage: "radial-gradient(circle at 100% 0%, rgba(30,215,96,0.35), transparent 55%)" },
      text: "text-white",
      muted: "text-white/65",
      badge: "bg-[#1ed760] text-black",
      pill: "bg-[#1ed760]/15 text-[#1ed760] ring-1 ring-[#1ed760]/30",
      button: "bg-[#1ed760] text-black hover:bg-[#3be477]",
      divider: "border-white/10",
      glow: "hover:shadow-[0_30px_80px_-20px_rgba(30,215,96,0.55)]",
      watermark: "text-[#1ed760]/10",
    },
  },
  {
    name: "Snapchat",
    handle: "youngtana",
    url: "https://www.snapchat.com/add/youngtana",
    cta: "Add Me",
    tagline: "Behind the scenes",
    status: "Story Active",
    stats: [
      { value: "98K", label: "Followers" },
      { value: "1.2K", label: "Snaps" },
    ],
    Icon: SnapchatIcon,
    theme: {
      card: "bg-[#FFFC00]",
      text: "text-black",
      muted: "text-black/70",
      badge: "bg-black text-[#FFFC00]",
      pill: "bg-black/10 text-black ring-1 ring-black/15",
      button: "bg-black text-[#FFFC00] hover:bg-black/85",
      divider: "border-black/15",
      glow: "hover:shadow-[0_30px_80px_-20px_rgba(255,252,0,0.5)]",
      watermark: "text-black/10",
    },
  },
];

const SUMMARY = [
  { value: "312K+", label: "Total Followers" },
  { value: "4", label: "Platforms" },
  { value: "Daily", label: "New Content" },
];
/* -------------------------------------------------------------------- */

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };

function PlatformCard({ p }: { p: Platform }) {
  const t = p.theme;
  return (
    <motion.a
      variants={fadeUp}
      href={p.url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${p.cta} Yung Ravage on ${p.name}`}
      style={t.style}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[28px] p-5 transition-all duration-500 active:scale-[0.98] sm:p-7 sm:hover:-translate-y-2 ${t.card} ${t.text} ${t.glow} focus:outline-none focus-visible:ring-4 focus-visible:ring-white/60`}
    >
      {/* Giant watermark logo */}
      <p.Icon
        className={`pointer-events-none absolute -bottom-10 -right-10 -z-10 h-48 w-48 rotate-[-12deg] transition-transform duration-700 group-hover:rotate-0 group-hover:scale-110 sm:h-56 sm:w-56 ${t.watermark}`}
      />
      {/* Glossy sheen */}
      <span className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-white/15 via-transparent to-transparent" />

      {/* Top row */}
      <div className="flex items-start justify-between gap-3">
        <span className={`flex h-14 w-14 items-center justify-center rounded-2xl shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-6 ${t.badge}`}>
          <p.Icon className="h-7 w-7" />
        </span>
        <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.15em] ${t.pill}`}>
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          {p.status}
        </span>
      </div>

      {/* Name */}
      <div className="mt-6 sm:mt-8">
        <h3 className={`${display.className} text-2xl font-black tracking-tight sm:text-[1.7rem]`}>{p.name}</h3>
        <p className={`mt-1 text-sm font-medium ${t.muted}`}>{p.handle}</p>
        <p className={`mt-3 text-[15px] font-semibold ${t.text}`}>{p.tagline}</p>
      </div>

      {/* Stats */}
      <div className={`mt-6 grid grid-cols-2 border-t pt-5 ${t.divider}`}>
        {p.stats.map((s, i) => (
          <div key={s.label} className={i === 1 ? `border-l pl-5 ${t.divider}` : ""}>
            <p className={`${display.className} text-2xl font-black sm:text-3xl`}>{s.value}</p>
            <p className={`mt-1 text-[11px] font-semibold uppercase tracking-[0.15em] ${t.muted}`}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-auto pt-6">
        <span
          className={`${display.className} inline-flex w-full items-center justify-center gap-2 rounded-2xl py-4 text-sm font-bold uppercase tracking-wider shadow-lg transition-all duration-300 ${t.button}`}
        >
          {p.cta}
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </span>
      </div>
    </motion.a>
  );
}

export default function SocialMedia() {
  return (
    <section
      id="platforms"
      className={`${body.className} relative isolate min-h-screen overflow-hidden bg-[#0b0910] py-20 text-white sm:py-24 lg:py-32`}
    >
      {/* Background: a hint of each brand colour */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#d62976]/20 blur-[120px]" />
        <div className="absolute right-[-6rem] top-1/3 h-80 w-80 rounded-full bg-[#ff0000]/15 blur-[120px]" />
        <div className="absolute bottom-10 left-1/4 h-72 w-72 rounded-full bg-[#1ed760]/10 blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 h-64 w-64 rounded-full bg-[#FFFC00]/10 blur-[120px]" />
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
              className={`${display.className} inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/80 sm:text-[11px]`}
            >
              <span className="flex -space-x-1">
                {["#d62976", "#ff0000", "#1ed760", "#FFFC00"].map((c) => (
                  <span key={c} className="h-2 w-2 rounded-full ring-1 ring-[#0b0910]" style={{ background: c }} />
                ))}
              </span>
              Connect
            </motion.span>
            <motion.h2
              variants={fadeUp}
              className={`${display.className} mt-5 text-[clamp(2.4rem,9vw,5rem)] font-black leading-[0.95] tracking-[-0.03em]`}
            >
              Follow the{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                Movement.
              </span>
            </motion.h2>
            <motion.p variants={fadeUp} className="mt-5 text-base leading-relaxed text-white/60 sm:text-lg">
              New music, behind the scenes and daily drops. Pick your platform and plug in with Yung Ravage.
            </motion.p>
          </div>
        </motion.div>

        {/* ---------- Cards ---------- */}
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={stagger}
          className="mt-12 grid grid-cols-1 gap-4 sm:mt-14 sm:grid-cols-2 sm:gap-5 xl:grid-cols-4"
        >
          {PLATFORMS.map((p) => (
            <PlatformCard key={p.name} p={p} />
          ))}
        </motion.div>

        {/* ---------- Summary ---------- */}
        <motion.ul
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          variants={stagger}
          className="mt-12 grid grid-cols-3 overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-md sm:mt-16"
        >
          {SUMMARY.map((s, i) => (
            <motion.li
              key={s.label}
              variants={fadeUp}
              className={`px-3 py-6 text-center sm:px-6 sm:py-8 ${i > 0 ? "border-l border-white/10" : ""}`}
            >
              <p className={`${display.className} text-xl font-black sm:text-4xl`}>{s.value}</p>
              <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-white/50 sm:text-xs">{s.label}</p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}