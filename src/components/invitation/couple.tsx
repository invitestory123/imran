"use client";

import { motion, useReducedMotion } from "framer-motion";
import { GraduationCap, Briefcase, Heart, Award } from "lucide-react";
import { Reveal, Arabesque, SectionHeading, Skyline } from "./atmosphere";
import { wedding } from "@/lib/wedding";

export function Couple() {
  const reduce = useReducedMotion();

  return (
    <section className="surface-parchment relative overflow-hidden px-6 py-20">
      <Arabesque opacity={0.06} />
      <div className="relative mx-auto max-w-lg">
        <SectionHeading kicker="Two hearts, one journey" title="The Blessed Couple" />

        <div className="mt-14 space-y-16">
          {/* GROOM CARD */}
          <Reveal delay={0.05} className="text-center">
            <motion.div
              className="relative mx-auto w-full max-w-[17rem]"
              initial={reduce ? false : { x: -30, rotate: -3, opacity: 0 }}
              whileInView={{ x: 0, rotate: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.03, rotate: -1 }}
            >
              <motion.div
                aria-hidden
                className="arch absolute -inset-3 bg-gradient-to-b from-gold/30 via-sky/25 to-meadow/35 blur-lg"
                animate={reduce ? {} : { scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <span
                aria-hidden
                className="arch pointer-events-none absolute -inset-1 border-2 border-gold/50 shadow-md"
              />
              <img
                src={wedding.groom.photo}
                alt={`Portrait of ${wedding.groom.fullName}`}
                loading="lazy"
                className="arch relative aspect-[2/3] w-full object-cover object-top shadow-soft ring-1 ring-gold/40"
              />
            </motion.div>

            <div className="mt-6">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold">
                The Groom
              </span>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-foreground">
                {wedding.groom.fullName}
              </h3>

              {/* Education & Profession */}
              <div className="mt-3 flex flex-col items-center gap-1.5 px-4 text-xs font-medium text-foreground/80">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-3 py-1 text-gold-dark font-medium border border-gold/30">
                  <GraduationCap className="h-3.5 w-3.5 text-gold shrink-0" />
                  {wedding.groom.degree}
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs text-foreground/90 font-semibold mt-0.5">
                  <Briefcase className="h-3.5 w-3.5 text-gold shrink-0" />
                  {wedding.groom.profession}
                </span>
              </div>

              {/* Lineage / Grandparents */}
              <div className="mx-auto mt-4 max-w-sm rounded-2xl border border-gold/40 bg-card/85 p-3.5 backdrop-blur-sm text-xs leading-relaxed shadow-sm">
                <p className="font-bold text-[#141e28]">{wedding.groom.line}</p>
                <p className="mt-1.5 font-bold text-[#141e28]">{wedding.groom.grandLine}</p>
              </div>
            </div>
          </Reveal>

          {/* ELEGANT DIVIDER WITH WEDS */}
          <motion.div
            className="flex items-center justify-center gap-4 text-center"
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true, amount: 0.8 }}
            transition={{ type: "spring", stiffness: 220, damping: 14 }}
          >
            <div className="h-px w-16 bg-gradient-to-r from-transparent via-gold/60 to-gold" />
            <span className="font-serif italic text-2xl text-gold font-bold">Weds</span>
            <div className="h-px w-16 bg-gradient-to-l from-transparent via-gold/60 to-gold" />
          </motion.div>

          {/* BRIDE CARD */}
          <Reveal delay={0.15} className="text-center">
            <motion.div
              className="relative mx-auto w-full max-w-[17rem]"
              initial={reduce ? false : { x: 30, rotate: 3, opacity: 0 }}
              whileInView={{ x: 0, rotate: 0, opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ scale: 1.03, rotate: 1 }}
            >
              <motion.div
                aria-hidden
                className="arch absolute -inset-3 bg-gradient-to-b from-blossom/45 via-gold/25 to-sky/30 blur-lg"
                animate={reduce ? {} : { scale: [1, 1.05, 1], opacity: [0.7, 1, 0.7] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              />
              <span
                aria-hidden
                className="arch pointer-events-none absolute -inset-1 border-2 border-gold/50 shadow-md"
              />
              <img
                src={wedding.bride.photo}
                alt={`Portrait of ${wedding.bride.fullName}`}
                loading="lazy"
                className="arch relative aspect-[2/3] w-full object-cover object-top shadow-soft ring-1 ring-gold/40"
              />
            </motion.div>

            <div className="mt-6">
              <span className="text-[0.68rem] font-semibold uppercase tracking-[0.3em] text-gold">
                The Bride
              </span>
              <h3 className="mt-1 font-display text-3xl sm:text-4xl font-bold text-foreground">
                {wedding.bride.fullName}
              </h3>

              {/* Education */}
              <div className="mt-3 flex flex-col items-center gap-1.5 px-4 text-xs font-medium text-foreground/80">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gold/10 px-3 py-1 text-gold-dark font-medium border border-gold/30">
                  <GraduationCap className="h-3.5 w-3.5 text-gold shrink-0" />
                  {wedding.bride.degree}
                </span>
              </div>

              {/* Lineage */}
              <div className="mx-auto mt-4 max-w-sm rounded-2xl border border-gold/20 bg-card/60 p-3.5 backdrop-blur-sm text-xs leading-relaxed text-muted-foreground">
                <p className="font-medium text-foreground/85">{wedding.bride.line}</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0">
        <Skyline />
      </div>
    </section>
  );
}
