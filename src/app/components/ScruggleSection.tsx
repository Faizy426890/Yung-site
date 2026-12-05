"use client";

import { useEffect, useRef, useState } from "react";
import { motion, type Variants } from "framer-motion";
import { Unbounded, DM_Sans } from "next/font/google";
import { Play, Pause, Flame, Mic2, ExternalLink, Volume2, VolumeX } from "lucide-react";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

/* ---------------- CONTENT ---------------- */
const ARTIST = "Yung Ravage";
const TITLE = "UP";
const VIDEO_ID = "KqSMfUG_Ee0";
const START_AT = 15; // seconds
const THUMB = `https://i.ytimg.com/vi/${VIDEO_ID}/hqdefault.jpg`;
const WATCH = `https://www.youtube.com/watch?v=${VIDEO_ID}&t=${START_AT}s`;

const POINTS = [
  { icon: Flame, title: "Raw & Honest", desc: "Real stories, no filter" },
  { icon: Mic2, title: "Built for the Grind", desc: "Motivation in every bar" },
];
/* ----------------------------------------- */

/* Minimal typing for the YouTube IFrame API */
type YTPlayer = {
  playVideo: () => void;
  pauseVideo: () => void;
  seekTo: (s: number, allowSeekAhead: boolean) => void;
  mute: () => void;
  unMute: () => void;
  isMuted: () => boolean;
  destroy: () => void;
};
declare global {
  interface Window {
    YT?: { Player: new (el: HTMLElement, opts: unknown) => YTPlayer; PlayerState: Record<string, number> };
    onYouTubeIframeAPIReady?: () => void;
  }
}

/** Loads the YouTube IFrame API once, no matter how many players use it */
let ytApiPromise: Promise<void> | null = null;
function loadYouTubeApi() {
  if (typeof window === "undefined") return Promise.resolve();
  if (window.YT?.Player) return Promise.resolve();
  if (!ytApiPromise) {
    ytApiPromise = new Promise<void>((resolve) => {
      const prev = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        prev?.();
        resolve();
      };
      const s = document.createElement("script");
      s.src = "https://www.youtube.com/iframe_api";
      s.async = true;
      document.head.appendChild(s);
    });
  }
  return ytApiPromise;
}

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.22, 1, 0.36, 1] } },
};
const stagger: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const inView = { initial: "hidden", whileInView: "show", viewport: { once: true, amount: 0.2 } } as const;

export default function ScruggleSection() {
  const frameRef = useRef<HTMLDivElement>(null); // wrapper we watch for visibility
  const mountRef = useRef<HTMLDivElement>(null); // div the API replaces with the iframe
  const playerRef = useRef<YTPlayer | null>(null);
  const userPausedRef = useRef(false);
  const userMutedRef = useRef(false); // visitor deliberately muted → never auto-unmute
  const wantSoundRef = useRef(false); // visitor interacted before the player existed

  const [ready, setReady] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);

  /* Create the player once the card scrolls into view, then autoplay from START_AT */
  useEffect(() => {
    const frame = frameRef.current;
    if (!frame) return;
    let cancelled = false;

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) {
          // Pause when scrolled away, resume when back (unless the user paused it)
          if (playerRef.current) playerRef.current.pauseVideo();
          return;
        }
        if (playerRef.current) {
          if (!userPausedRef.current) playerRef.current.playVideo();
          return;
        }

        await loadYouTubeApi();
        if (cancelled || !mountRef.current || !window.YT) return;

        playerRef.current = new window.YT.Player(mountRef.current, {
          videoId: VIDEO_ID,
          width: "100%",
          height: "100%",
          playerVars: {
            autoplay: 1,
            mute: 1, // browsers only allow autoplay when muted
            start: START_AT,
            controls: 0,
            playsinline: 1,
            rel: 0,
            modestbranding: 1,
            iv_load_policy: 3,
            disablekb: 1,
          },
          events: {
            onReady: (e: { target: YTPlayer }) => {
              // If the visitor has already clicked/tapped/typed on the page,
              // the browser allows sound right away.
              const activated =
                typeof navigator !== "undefined" &&
                (navigator as Navigator & { userActivation?: { hasBeenActive: boolean } }).userActivation
                  ?.hasBeenActive;
              if ((activated || wantSoundRef.current) && !userMutedRef.current) {
                e.target.unMute();
                setMuted(false);
              } else {
                e.target.mute();
              }
              e.target.playVideo();
              setReady(true);
            },
            onStateChange: (e: { data: number; target: YTPlayer }) => {
              const S = window.YT!.PlayerState;
              if (e.data === S.PLAYING) setPlaying(true);
              if (e.data === S.PAUSED) setPlaying(false);
              if (e.data === S.ENDED) {
                // loop back to the hook instead of the very start
                e.target.seekTo(START_AT, true);
                e.target.playVideo();
              }
            },
          },
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(frame);

    /* Turn sound on automatically at the visitor's first click, tap or key press
       anywhere on the page (the earliest moment browsers permit audio). */
    const enableSound = (ev: Event) => {
      const target = ev.target as HTMLElement | null;
      if (target?.closest("[data-mute-btn]")) return; // let the mute button handle itself
      if (userMutedRef.current) return;
      const p = playerRef.current;
      if (p) {
        p.unMute();
        setMuted(false);
      } else {
        wantSoundRef.current = true; // player not created yet → unmute when ready
      }
      removeSoundListeners();
    };
    const soundEvents = ["pointerdown", "keydown", "touchstart"] as const;
    const removeSoundListeners = () =>
      soundEvents.forEach((t) => window.removeEventListener(t, enableSound, true));
    soundEvents.forEach((t) => window.addEventListener(t, enableSound, { capture: true, passive: true }));

    return () => {
      cancelled = true;
      removeSoundListeners();
      observer.disconnect();
      playerRef.current?.destroy();
      playerRef.current = null;
    };
  }, []);

  const togglePlay = () => {
    const p = playerRef.current;
    if (!p) return;
    if (playing) {
      userPausedRef.current = true;
      p.pauseVideo();
    } else {
      userPausedRef.current = false;
      p.playVideo();
    }
  };

  const toggleMute = (e: React.MouseEvent) => {
    e.stopPropagation();
    const p = playerRef.current;
    if (!p) return;
    if (p.isMuted()) {
      userMutedRef.current = false;
      p.unMute();
      setMuted(false);
    } else {
      userMutedRef.current = true;
      p.mute();
      setMuted(true);
    }
  };

  return (
    <section
      id="up"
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
          {/* Faded cover as card background */}
          <div aria-hidden className="absolute inset-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={THUMB} alt="" className="h-full w-full scale-110 object-cover opacity-25 blur-[2px] grayscale-[40%]" />
            <div className="absolute inset-0 bg-gradient-to-br from-[#0b0910]/95 via-[#0b0910]/80 to-violet-950/70" />
          </div>

          <div className="relative grid gap-8 p-5 sm:p-8 lg:grid-cols-[1fr_1.15fr] lg:items-center lg:gap-12 lg:p-12">
            {/* ===== Auto-playing video ===== */}
            <div className="order-1 lg:order-2">
              <div
                ref={frameRef}
                className="group relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl"
              >
                {/* The YouTube iframe lands here. pointer-events-none so our overlay gets the clicks */}
                <div className="pointer-events-none absolute inset-0 [&>iframe]:h-full [&>iframe]:w-full">
                  <div ref={mountRef} />
                </div>

                {/* Thumbnail before the video starts AND whenever it's paused:
                    hides YouTube's own "More videos" pause panel */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={THUMB}
                  alt={`${TITLE} cover`}
                  className={`pointer-events-none absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
                    ready && playing ? "opacity-0" : "opacity-100"
                  }`}
                />
                {ready && !playing && <div className="pointer-events-none absolute inset-0 bg-black/40" />}

                {/* Click anywhere on the video to pause / play */}
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={playing ? `Pause ${TITLE}` : `Play ${TITLE}`}
                  className="absolute inset-0 flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-fuchsia-400"
                >
                  <span
                    className={`flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-[0_10px_40px_-5px_rgba(192,38,211,0.8)] transition-all duration-300 sm:h-20 sm:w-20
                      ${playing ? "scale-90 opacity-0 group-hover:opacity-100" : "scale-100 opacity-100"}`}
                  >
                    {playing ? (
                      <Pause className="h-7 w-7 fill-white text-white sm:h-8 sm:w-8" />
                    ) : (
                      <Play className="ml-1 h-7 w-7 fill-white text-white sm:h-8 sm:w-8" />
                    )}
                  </span>
                </button>

                {/* Status + sound controls */}
                <div className="pointer-events-none absolute inset-x-3 bottom-3 flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-md bg-black/60 px-2.5 py-1 text-[11px] font-medium text-white/85 backdrop-blur-md">
                    <span className={`h-1.5 w-1.5 rounded-full ${playing ? "animate-pulse bg-fuchsia-400" : "bg-white/50"}`} />
                    {playing ? "Now Playing" : "Paused"}
                  </span>
                  <button
                    type="button"
                    data-mute-btn
                    onClick={toggleMute}
                    disabled={!ready}
                    className="pointer-events-auto inline-flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1.5 text-[11px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-black/80 disabled:opacity-50"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                    {muted ? "Sound off" : "Sound on"}
                  </button>
                </div>
              </div>
            </div>

            {/* ===== Text ===== */}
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
                Unapologetic energy from {ARTIST}: a record built from the grind and made for anyone still pushing
                to get up and stay up.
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
                  onClick={togglePlay}
                  disabled={!ready}
                  className={`${display.className} inline-flex items-center justify-center gap-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-7 py-4 text-sm font-semibold uppercase tracking-wider shadow-[0_10px_40px_-8px_rgba(139,92,246,0.75)] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-400 disabled:opacity-70`}
                >
                  {playing ? <Pause className="h-4 w-4 fill-white" /> : <Play className="h-4 w-4 fill-white" />}
                  {playing ? "Pause" : "Play Now"}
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