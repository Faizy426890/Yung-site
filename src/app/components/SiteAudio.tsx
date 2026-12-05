"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Unbounded, DM_Sans } from "next/font/google";
import { Play, Pause, Volume2, VolumeX, ChevronDown, Music2 } from "lucide-react";

const display = Unbounded({ subsets: ["latin"], weight: ["600", "700", "800", "900"], display: "swap" });
const body = DM_Sans({ subsets: ["latin"], weight: ["400", "500", "700"], display: "swap" });

/* ---------------- CONTENT ---------------- */
const SONG = {
  title: "UP",
  artist: "Yung Ravage",
  src: "https://res.cloudinary.com/fhf2q5rw/video/upload/v1796440920/UP.mp3",
  cover: "https://i.ytimg.com/vi/KqSMfUG_Ee0/hqdefault.jpg",
  startAt: 15, // seconds
};
const ENTRY_BG =
  "https://res.cloudinary.com/fhf2q5rw/image/upload/v1796260516/WhatsApp_Image_2026-12-03_at_06.02.20.jpg";
/* ----------------------------------------- */

/** Any other player on the site can call this to pause the background song */
export const pauseSiteAudio = () => {
  if (typeof window !== "undefined") window.dispatchEvent(new Event("site-audio:pause"));
};

const store = {
  get: (k: string, s: Storage | undefined) => {
    try {
      return s?.getItem(k) ?? null;
    } catch {
      return null;
    }
  },
  set: (k: string, v: string, s: Storage | undefined) => {
    try {
      s?.setItem(k, v);
    } catch {
      /* storage blocked: ignore */
    }
  },
};

const WAVE = Array.from({ length: 28 }, (_, i) => Math.round(25 + Math.abs(Math.sin(i * 0.7) * Math.cos(i * 0.3)) * 75));

const fmt = (s: number) => {
  if (!isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
};

export default function SiteAudio() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [showEntry, setShowEntry] = useState(true);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [minimized, setMinimized] = useState(false);

  /* Returning in the same browser session → skip the intro */
  useEffect(() => {
    const ss = typeof window !== "undefined" ? window.sessionStorage : undefined;
    const ls = typeof window !== "undefined" ? window.localStorage : undefined;
    if (store.get("yr-entered", ss) === "1") setShowEntry(false);
    if (store.get("yr-muted", ls) === "1") setMuted(true);
  }, []);

  /* Lock page scroll while the intro is open */
  useEffect(() => {
    document.documentElement.style.overflow = showEntry ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [showEntry]);

  /* Keep the audio element in sync with the mute state */
  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = muted;
  }, [muted]);

  /* Other players (YouTube embeds) ask us to pause */
  useEffect(() => {
    const onPause = () => audioRef.current?.pause();
    window.addEventListener("site-audio:pause", onPause);
    return () => window.removeEventListener("site-audio:pause", onPause);
  }, []);

  const start = useCallback(async (withSound: boolean) => {
    const a = audioRef.current;
    store.set("yr-entered", "1", window.sessionStorage);
    setShowEntry(false);
    if (!a || !withSound) return;
    try {
      if (a.currentTime < SONG.startAt) a.currentTime = SONG.startAt;
      await a.play();
    } catch {
      /* the tap allows playback, so this only fails if the file can't load */
    }
  }, []);

  const togglePlay = async () => {
    const a = audioRef.current;
    if (!a) return;
    if (a.paused) {
      if (a.currentTime < SONG.startAt) a.currentTime = SONG.startAt;
      try {
        await a.play();
      } catch {
        /* ignore */
      }
    } else a.pause();
  };

  const toggleMute = () => {
    setMuted((m) => {
      store.set("yr-muted", m ? "0" : "1", window.localStorage);
      return !m;
    });
  };

  const seek = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = "touches" in e ? e.touches[0].clientX : e.clientX;
    a.currentTime = Math.min(Math.max((x - rect.left) / rect.width, 0), 1) * duration;
  };

  const progress = duration ? (time / duration) * 100 : 0;

  return (
    <div className={body.className}>
      <audio
        ref={audioRef}
        src={SONG.src}
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={(e) => {
          e.currentTarget.currentTime = SONG.startAt;
          e.currentTarget.play().catch(() => {});
        }}
      />

      {/* ================= ENTRY SCREEN ================= */}
      <AnimatePresence>
        {showEntry && (
          <motion.div
            key="entry"
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#0b0910] px-6 text-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, scale: 1.08, filter: "blur(12px)" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-label="Enter site"
          >
            {/* Background */}
            <motion.div
              aria-hidden
              className="absolute inset-0"
              initial={{ scale: 1.2 }}
              animate={{ scale: 1 }}
              transition={{ duration: 8, ease: "easeOut" }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={ENTRY_BG} alt="" className="h-full w-full object-cover object-[65%_center] opacity-40" />
            </motion.div>
            <div aria-hidden className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,9,16,0.35),#0b0910_75%)]" />
            <div aria-hidden className="absolute inset-0 bg-violet-950/40 mix-blend-multiply" />
            <div aria-hidden className="absolute left-1/2 top-1/2 h-[40rem] w-[40rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-fuchsia-600/20 blur-[140px]" />

            {/* Content */}
            <div className="relative flex flex-col items-center text-center">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.8 }}
                className={`${display.className} text-[10px] font-semibold uppercase tracking-[0.45em] text-violet-300 sm:text-xs`}
              >
                Atlanta · Detroit
              </motion.p>

              <motion.h1
                initial={{ opacity: 0, y: 30, letterSpacing: "0.2em" }}
                animate={{ opacity: 1, y: 0, letterSpacing: "-0.03em" }}
                transition={{ delay: 0.35, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className={`${display.className} mt-4 text-[clamp(2.75rem,13vw,8rem)] font-black uppercase leading-[0.85]`}
              >
                Yung
                <br />
                <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
                  Ravage
                </span>
              </motion.h1>

              {/* Big ENTER button with pulsing rings */}
              <motion.button
                type="button"
                onClick={() => start(true)}
                initial={{ opacity: 0, scale: 0.6 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.9, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                className="group relative mt-12 flex h-32 w-32 items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-fuchsia-400/60 sm:h-40 sm:w-40"
                aria-label={`Enter and play ${SONG.title}`}
              >
                <span className="absolute inset-0 animate-ping rounded-full bg-fuchsia-500/25 [animation-duration:2.2s]" />
                <span className="absolute -inset-4 rounded-full border border-white/10" />
                <span className="absolute -inset-9 rounded-full border border-white/5" />
                <span className="absolute inset-0 rounded-full bg-gradient-to-br from-violet-500 via-fuchsia-500 to-pink-500 shadow-[0_20px_80px_-10px_rgba(192,38,211,0.9)]" />
                <span className="relative flex flex-col items-center">
                  <Play className="ml-1 h-8 w-8 fill-white text-white sm:h-10 sm:w-10" />
                  <span className={`${display.className} mt-2 text-[11px] font-bold uppercase tracking-[0.3em] sm:text-xs`}>
                    Enter
                  </span>
                </span>
              </motion.button>

              {/* Now playing teaser */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.4, duration: 0.8 }}
                className="mt-14 flex items-center gap-3 rounded-full border border-white/10 bg-white/5 py-2 pl-2 pr-5 backdrop-blur-xl"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={SONG.cover} alt="" className="h-9 w-9 rounded-full object-cover" />
                <div className="text-left">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-white/50">Now playing</p>
                  <p className={`${display.className} text-sm font-bold`}>
                    {SONG.title} <span className="font-medium text-white/50">· {SONG.artist}</span>
                  </p>
                </div>
                <div className="ml-2 flex h-5 items-center gap-[2px]" aria-hidden>
                  {WAVE.slice(0, 12).map((h, i) => (
                    <span key={i} className="sa-wave w-[2px] rounded-full bg-fuchsia-400" style={{ height: `${h}%`, animationDelay: `${i * 0.08}s` }} />
                  ))}
                </div>
              </motion.div>

              <motion.button
                type="button"
                onClick={() => start(false)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.7 }}
                className="mt-6 text-xs font-medium text-white/45 underline-offset-4 transition-colors hover:text-white/80 hover:underline"
              >
                Enter without sound
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= FLOATING MINI PLAYER ================= */}
      <AnimatePresence>
        {!showEntry && (
          <motion.div
            key="player"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ delay: 0.6, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed bottom-3 left-3 right-3 z-[90] text-white sm:bottom-6 sm:left-auto sm:right-6 sm:w-[360px]"
          >
            <AnimatePresence mode="wait" initial={false}>
              {minimized ? (
                /* ---- Minimized: spinning vinyl bubble ---- */
                <motion.button
                  key="mini"
                  type="button"
                  onClick={() => setMinimized(false)}
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.6, opacity: 0 }}
                  className="ml-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#0b0910]/80 p-1.5 shadow-[0_15px_50px_-10px_rgba(192,38,211,0.7)] ring-1 ring-white/15 backdrop-blur-xl"
                  aria-label="Open music player"
                >
                  <span className="relative h-full w-full">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={SONG.cover}
                      alt=""
                      className={`h-full w-full rounded-full object-cover ${playing ? "animate-[spin_6s_linear_infinite]" : ""}`}
                    />
                    <span className="absolute left-1/2 top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0b0910] ring-2 ring-white/40" />
                    {playing && <span className="absolute -inset-1.5 animate-ping rounded-full border border-fuchsia-400/40" />}
                  </span>
                </motion.button>
              ) : (
                /* ---- Full mini player ---- */
                <motion.div
                  key="full"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  className="relative overflow-hidden rounded-2xl bg-[#0b0910]/75 p-3 shadow-[0_25px_70px_-15px_rgba(0,0,0,0.9),0_0_0_1px_rgba(255,255,255,0.08)] backdrop-blur-2xl"
                >
                  {/* Ambient cover glow */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={SONG.cover} alt="" aria-hidden className="absolute inset-0 -z-10 h-full w-full scale-150 object-cover opacity-30 blur-2xl" />
                  <span className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent" />

                  <div className="flex items-center gap-3">
                    {/* Vinyl cover */}
                    <div className="relative h-14 w-14 shrink-0">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={SONG.cover}
                        alt={`${SONG.title} cover`}
                        className={`h-full w-full rounded-full object-cover ring-2 ring-white/15 ${playing ? "animate-[spin_6s_linear_infinite]" : ""}`}
                      />
                      <span className="absolute left-1/2 top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#0b0910] ring-2 ring-white/40" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <p className={`${display.className} truncate text-sm font-bold`}>{SONG.title}</p>
                        {playing && !muted && (
                          <span className="flex h-3 items-end gap-[2px]" aria-hidden>
                            {[0, 0.2, 0.4].map((d) => (
                              <span key={d} className="sa-eq w-[2px] rounded-full bg-fuchsia-400" style={{ animationDelay: `${d}s` }} />
                            ))}
                          </span>
                        )}
                      </div>
                      <p className="truncate text-xs text-white/55">{SONG.artist}</p>
                    </div>

                    <button
                      type="button"
                      onClick={toggleMute}
                      className="flex h-9 w-9 items-center justify-center rounded-full text-white/70 transition-colors hover:bg-white/10 hover:text-white"
                      aria-label={muted ? "Unmute" : "Mute"}
                    >
                      {muted ? <VolumeX className="h-[18px] w-[18px]" /> : <Volume2 className="h-[18px] w-[18px]" />}
                    </button>
                    <button
                      type="button"
                      onClick={togglePlay}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 shadow-[0_8px_24px_-6px_rgba(192,38,211,0.8)] transition-transform hover:scale-105 active:scale-95"
                      aria-label={playing ? "Pause" : "Play"}
                    >
                      {playing ? <Pause className="h-5 w-5 fill-white" /> : <Play className="ml-0.5 h-5 w-5 fill-white" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => setMinimized(true)}
                      className="flex h-9 w-7 items-center justify-center text-white/50 transition-colors hover:text-white"
                      aria-label="Minimize player"
                    >
                      <ChevronDown className="h-5 w-5" />
                    </button>
                  </div>

                  {/* Progress */}
                  <div className="mt-3 flex items-center gap-2.5">
                    <span className="w-8 text-right text-[10px] tabular-nums text-white/50">{fmt(time)}</span>
                    <div
                      className="group/bar relative h-4 flex-1 cursor-pointer"
                      onClick={seek}
                      role="slider"
                      aria-label="Seek"
                      aria-valuemin={0}
                      aria-valuemax={Math.round(duration)}
                      aria-valuenow={Math.round(time)}
                    >
                      <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-white/15" />
                      <div
                        className="absolute left-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet-400 to-fuchsia-400"
                        style={{ width: `${progress}%` }}
                      />
                      <div
                        className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0 shadow transition-opacity group-hover/bar:opacity-100"
                        style={{ left: `${progress}%` }}
                      />
                    </div>
                    <span className="w-8 text-[10px] tabular-nums text-white/50">{fmt(duration)}</span>
                  </div>

                  {!playing && time === 0 && (
                    <p className="mt-2 flex items-center justify-center gap-1.5 text-[11px] text-white/50">
                      <Music2 className="h-3 w-3" /> Tap play to hear {SONG.title}
                    </p>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @keyframes saWave { 0%,100% { transform: scaleY(1); } 50% { transform: scaleY(.35); } }
        .sa-wave { transform-origin: center; animation: saWave 1.1s ease-in-out infinite; }
        @keyframes saEq { 0%,100% { height: 30%; } 50% { height: 100%; } }
        .sa-eq { height: 30%; animation: saEq .9s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) { .sa-wave, .sa-eq { animation: none; } }
      `}</style>
    </div>
  );
}