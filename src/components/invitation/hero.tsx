"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ChevronDown, MapPin, Sparkles } from "lucide-react";
import { useRef } from "react";
import { Aurora, FloralDivider } from "./atmosphere";
import { wedding } from "@/lib/wedding";

export function Hero({ start = true }: { start?: boolean }) {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Layered parallax: text drifts up and fades, artwork lags behind.
  const textY = useTransform(scrollYProgress, [0, 1], [0, -90]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const artY = useTransform(scrollYProgress, [0, 1], [0, 60]);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const rise = (delay: number) => ({
    initial: reduce ? {} : { opacity: 0, y: 22 },
    animate: start ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.9, delay, ease: [0.22, 1, 0.36, 1] as const },
  });

  return (
    <section
      ref={ref}
      className="relative flex min-h-[100svh] flex-col overflow-hidden bg-sky-mist"
    >
      <Aurora className="opacity-40" />

      {/* Couple illustration in Madinah Sharif */}
      <motion.img
        src={wedding.heroArt}
        alt="Gooty Muhammad Imran & Makandar Nasreen at Al-Masjid an-Nabayi, Madinah Sharif"
        width={1024}
        height={1536}
        style={{
          y: reduce ? 0 : artY,
          scale: reduce ? 1 : artScale,
          maskImage: "linear-gradient(to bottom, transparent 0%, black 28%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 28%)",
        }}
        initial={reduce ? {} : { opacity: 0, scale: 1.08 }}
        animate={start ? { opacity: 1, scale: 1 } : {}}
        transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[58%] w-full object-cover object-bottom"
      />

      <motion.div
        style={{ y: reduce ? 0 : textY, opacity: reduce ? 1 : textOpacity }}
        className="relative z-10 mx-auto w-full max-w-lg px-6 pt-[8vh] pb-12 text-center flex flex-col items-center"
      >
        {/* Bismillah */}
        <motion.p
          {...rise(0.05)}
          className="font-display text-2xl sm:text-3xl text-gold drop-shadow-sm font-semibold"
          dir="rtl"
          lang="ar"
        >
          {wedding.bismillah}
        </motion.p>
        <motion.p
          {...rise(0.12)}
          className="mt-2 text-[0.68rem] uppercase tracking-[0.28em] text-foreground/80 font-medium max-w-sm"
        >
          {wedding.bismillahLatin}
        </motion.p>

        {/* Parents and Host Invitation */}
        <motion.div {...rise(0.22)} className="mt-6 max-w-md">
          <p className="font-display text-base sm:text-lg font-semibold text-foreground/90">
            {wedding.parentsInvite}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground italic">
            {wedding.requestNote}
          </p>
        </motion.div>

        {/* The Couple's Names */}
        <motion.div {...rise(0.32)} className="mt-6 w-full">
          <h1 className="font-display text-foreground">
            <span className="block text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {wedding.groom.fullName}
            </span>
            <span className="mt-1 block text-xs tracking-wider uppercase text-gold font-medium">
              {wedding.groom.profession}
            </span>

            <motion.span
              className="my-3 block text-2xl font-serif italic text-gold"
              animate={reduce || !start ? {} : { scale: [1, 1.15, 1] }}
              transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
            >
              — WEDS —
            </motion.span>

            <span className="block text-3xl sm:text-4xl font-bold tracking-tight text-foreground">
              {wedding.bride.fullName}
            </span>
            <span className="mt-1 block text-xs tracking-wider uppercase text-gold font-medium">
              {wedding.bride.degree}
            </span>
          </h1>
        </motion.div>

        <motion.div {...rise(0.42)}>
          <FloralDivider className="mt-5" />
        </motion.div>

        {/* Dual Ceremony Highlights */}
        <motion.div
          {...rise(0.5)}
          className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-2.5 w-full max-w-md"
        >
          {/* Nikah Highlight */}
          <div className="rounded-2xl border border-gold/40 bg-card/90 px-4 py-3 shadow-soft backdrop-blur-md text-left flex flex-col justify-between">
            <div>
              <span className="inline-block text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold">
                Nikah Ceremony
              </span>
              <p className="font-display text-sm font-semibold text-foreground">
                {wedding.nikah.dateLabel}
              </p>
            </div>
            <p className="mt-1 flex items-center gap-1 text-[0.72rem] text-muted-foreground truncate">
              <MapPin className="h-3 w-3 text-gold shrink-0" />
              {wedding.nikah.venueName}, {wedding.nikah.address}
            </p>
          </div>

          {/* Valima Highlight */}
          <div className="rounded-2xl border border-gold/40 bg-card/90 px-4 py-3 shadow-soft backdrop-blur-md text-left flex flex-col justify-between">
            <div>
              <span className="inline-block text-[0.62rem] font-bold uppercase tracking-[0.2em] text-gold">
                Valima Ceremony
              </span>
              <p className="font-display text-sm font-semibold text-foreground">
                {wedding.valima.dateLabel}
              </p>
            </div>
            <p className="mt-1 flex items-center gap-1 text-[0.72rem] text-muted-foreground truncate">
              <MapPin className="h-3 w-3 text-gold shrink-0" />
              {wedding.valima.venueName}, {wedding.valima.address}
            </p>
          </div>
        </motion.div>
      </motion.div>

      {/* Down indicator */}
      <motion.div
        aria-hidden
        className="absolute bottom-5 left-1/2 z-10 -translate-x-1/2 text-foreground/70 flex flex-col items-center gap-1"
        animate={reduce ? {} : { y: [0, 6, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[0.6rem] uppercase tracking-[0.25em] text-gold">Scroll Down</span>
        <ChevronDown className="h-4 w-4" />
      </motion.div>
    </section>
  );
}
