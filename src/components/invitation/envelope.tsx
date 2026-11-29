"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, Calendar, Heart } from "lucide-react";
import { useEffect, useState } from "react";
import { wedding } from "@/lib/wedding";

/** Ornate gilded corner flourish for the outer frame. */
function FrameCorner({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 64 64"
      className={`pointer-events-none absolute h-16 w-16 text-gold/70 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      <path d="M2 62V22C2 11 11 2 22 2h40" />
      <path d="M8 62V24c0-9 7-16 16-16h38" opacity="0.55" />
      <path d="M14 30c8 0 14-6 14-14" opacity="0.8" />
      <circle cx="21" cy="21" r="2.4" fill="currentColor" stroke="none" />
      <path d="M28 16c5-4 11-4 16 0-5 4-11 4-16 0Z" opacity="0.9" />
      <path d="M16 28c-4 5-4 11 0 16 4-5 4-11 0-16Z" opacity="0.9" />
    </svg>
  );
}

/**
 * Full-screen Interactive Invitation Intro:
 * Shows cover image with Bismillah, Couple names, and an interactive open trigger.
 * On tap, triggers opening into the main wedding page and begins the audio.
 */
export function EnvelopeIntro({ open, onOpen }: { open: boolean; onOpen: () => void }) {
  const reduce = useReducedMotion();
  const [isFading, setIsFading] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handleOpen = () => {
    if (isFading) return;
    setIsFading(true);
    setTimeout(() => {
      onOpen();
    }, 600);
  };

  return (
    <AnimatePresence>
      {!open && (
        <motion.div
          key="intro-overlay"
          className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden bg-black"
          initial={{ opacity: 0 }}
          animate={{ opacity: isFading ? 0 : 1 }}
          exit={{ opacity: 0, scale: 1.05, filter: "blur(12px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label="Click anywhere to open wedding invitation"
            className="relative flex h-full w-full max-w-4xl flex-col items-center justify-between py-10 px-6 cursor-pointer outline-none group select-none overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
          >
            {/* Background cover image */}
            <motion.img
              src={wedding.introCover}
              alt="Gooty Muhammad Imran & Mankandar Nasreen Wedding Invitation Cover"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center filter brightness-[0.88] contrast-[1.05] transition-transform duration-1000 ease-out group-hover:scale-[1.02]"
              initial={reduce ? {} : { scale: 1.06 }}
              animate={{ scale: 1 }}
              transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Subtle top & bottom gradients for legible gold text */}
            <div
              aria-hidden
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-black/35 to-black/85"
            />

            {/* Gilded outer border frame */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute inset-4 rounded-3xl border border-gold/45 shadow-2xl"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 1.2 }}
            >
              <span className="absolute inset-[6px] rounded-[1.25rem] border border-gold/25" />
              <FrameCorner className="-left-1 -top-1" />
              <FrameCorner className="-right-1 -top-1 scale-x-[-1]" />
              <FrameCorner className="-bottom-1 -left-1 scale-y-[-1]" />
              <FrameCorner className="-bottom-1 -right-1 scale-[-1]" />
            </motion.div>

            {/* Drifting light motes */}
            {!reduce &&
              Array.from({ length: 16 }, (_, i) => (
                <motion.span
                  key={i}
                  aria-hidden
                  className="pointer-events-none absolute rounded-full bg-gold/70 blur-[1px]"
                  style={{
                    left: `${(i * 67) % 100}%`,
                    top: `${(i * 41) % 100}%`,
                    width: 3 + (i % 3),
                    height: 3 + (i % 3),
                  }}
                  animate={{ y: [0, -30, 0], opacity: [0.2, 0.9, 0.2] }}
                  transition={{
                    duration: 6 + (i % 4),
                    delay: (i * 0.5) % 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}

            {/* Top Section: Bismillah & Parents Line */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="relative z-10 flex flex-col items-center text-center mt-2 max-w-md px-4"
            >
              <p
                className="font-display text-2xl sm:text-4xl leading-relaxed text-gold drop-shadow-[0_2px_14px_rgba(0,0,0,0.95)] font-semibold"
                dir="rtl"
                lang="ar"
              >
                {wedding.bismillah}
              </p>
              <p className="mt-1 text-[0.62rem] uppercase tracking-[0.26em] text-white/90 drop-shadow">
                {wedding.bismillahLatin}
              </p>

              <div className="mt-4 flex items-center gap-3 text-gold/80">
                <span className="h-px w-12 bg-gradient-to-r from-transparent via-gold/80 to-transparent" />
                <span className="text-[0.68rem] font-medium uppercase tracking-[0.28em] text-gold">
                  Wedding Invitation
                </span>
                <span className="h-px w-12 bg-gradient-to-l from-transparent via-gold/80 to-transparent" />
              </div>

              <p className="mt-2 text-xs text-white/80 drop-shadow line-clamp-2">
                {wedding.parentsInvite}
              </p>
            </motion.div>

            {/* Middle Spacer */}
            <div className="my-auto" />

            {/* Bottom Section: Couple Names & Interactive Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="relative z-10 flex flex-col items-center text-center mb-2 px-4"
            >
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-wide text-white drop-shadow-[0_3px_16px_rgba(0,0,0,0.95)]">
                {wedding.groom.name} <span className="italic text-gold">&amp;</span>{" "}
                {wedding.bride.name}
              </h2>

              <p className="mt-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.3em] text-gold drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                Nikah &amp; Valima Ceremonies
              </p>
              <p className="mt-1 text-[0.72rem] tracking-wider text-white/80">
                14th January 2027 (Madinah) · 31st January 2027 (Anantapur)
              </p>

              {/* Glowing Interactive Button */}
              <div className="mt-6 flex items-center gap-2.5 rounded-full border border-gold/70 bg-black/70 px-8 py-3.5 backdrop-blur-md shadow-2xl transition-all duration-300 group-hover:border-gold group-hover:bg-black/85 group-hover:scale-105 group-hover:shadow-[0_0_25px_rgba(234,179,8,0.4)]">
                <Sparkles className="h-4 w-4 text-gold animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold uppercase tracking-[0.32em] text-white">
                  Tap to Open Invitation
                </span>
                <motion.svg
                  width="14"
                  height="14"
                  viewBox="0 0 18 10"
                  fill="none"
                  aria-hidden
                  className="text-gold"
                  animate={reduce ? {} : { y: [0, 3, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <path
                    d="M1 1l8 7 8-7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </motion.svg>
              </div>
            </motion.div>
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
