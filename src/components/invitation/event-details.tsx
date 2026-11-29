"use client";

import { motion } from "framer-motion";
import { CalendarPlus, Clock, MapPin, Navigation, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { Reveal, Arabesque, Corners, SectionHeading, Skyline } from "./atmosphere";
import { Button } from "@/components/ui/button";
import { openGoogleCalendar } from "@/lib/calendar";
import { wedding } from "@/lib/wedding";

export function EventDetails() {
  const addNikahToCalendar = () => {
    openGoogleCalendar("nikah");
    toast.success("Opening Google Calendar for Nikah...", {
      description: `${wedding.nikah.dateLabel} · ${wedding.nikah.venueName}`,
    });
  };

  const addValimaToCalendar = () => {
    openGoogleCalendar("valima");
    toast.success("Opening Google Calendar for Valima...", {
      description: `${wedding.valima.dateLabel} · ${wedding.valima.venueName}`,
    });
  };

  return (
    <section className="surface-dawn relative overflow-hidden px-6 py-20">
      <Arabesque opacity={0.07} size={140} />
      <div className="relative mx-auto max-w-lg">
        <SectionHeading kicker="Join our joyous celebration" title="Ceremonies & Events" />

        <div className="mt-10 space-y-8">
          {/* 1. NIKAH CEREMONY */}
          <Reveal delay={0.08}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="gilded-card relative rounded-3xl p-7 text-center overflow-hidden"
            >
              <Corners />
              <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark border border-gold/30 mb-3">
                <Sparkles className="h-3 w-3 text-gold" />
                Nikah Ceremony
              </div>

              <p className="font-display text-2xl sm:text-3xl font-bold text-gilded">
                {wedding.nikah.dateLabel}
              </p>

              <div className="my-4 h-px bg-gold/20" />

              <p className="flex items-center justify-center gap-2 font-display text-xl text-foreground font-semibold">
                <MapPin className="h-4 w-4 text-gold shrink-0" />
                {wedding.nikah.venueName}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {wedding.nikah.address}
              </p>

              <div className="mt-6 flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={addNikahToCalendar}
                  size="default"
                  className="flex-1 rounded-full bg-gold text-gold-foreground font-medium shadow-soft hover:bg-gold/90 h-11"
                >
                  <CalendarPlus className="mr-2 h-4 w-4" />
                  Save Nikah
                </Button>

                <Button
                  asChild
                  variant="outline"
                  size="default"
                  className="flex-1 rounded-full border-gold/40 text-foreground hover:bg-gold/10 h-11"
                >
                  <a href={wedding.nikah.mapsUrl} target="_blank" rel="noreferrer noopener">
                    <Navigation className="mr-2 h-4 w-4 text-gold" />
                    Get Directions
                  </a>
                </Button>
              </div>
            </motion.div>
          </Reveal>

          {/* 2. VALIMA CEREMONY */}
          <Reveal delay={0.16}>
            <motion.div
              whileHover={{ y: -4 }}
              transition={{ type: "spring", stiffness: 260, damping: 22 }}
              className="gilded-card relative overflow-hidden rounded-3xl"
            >
              <div className="relative">
                <img
                  src={wedding.valima.preview}
                  alt={`Map preview of ${wedding.valima.venueName}`}
                  loading="lazy"
                  className="h-48 w-full object-cover"
                />
                <motion.span
                  aria-hidden
                  className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/40"
                  animate={{ scale: [1, 2.2], opacity: [0.6, 0] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "easeOut" }}
                />
              </div>

              <div className="p-7 text-center">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-gold/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em] text-gold-dark border border-gold/30 mb-3">
                  <Sparkles className="h-3 w-3 text-gold" />
                  Valima Ceremony
                </div>

                <p className="font-display text-2xl sm:text-3xl font-bold text-gilded">
                  {wedding.valima.dateLabel}
                </p>
                <p className="mt-2 flex items-center justify-center gap-2 text-sm font-medium text-foreground/80">
                  <Clock className="h-4 w-4 text-gold" />
                  {wedding.valima.timeLabel}
                </p>

                <div className="my-4 h-px bg-gold/20" />

                <p className="flex items-center justify-center gap-2 font-display text-xl text-foreground font-semibold">
                  <MapPin className="h-4 w-4 text-gold shrink-0" />
                  {wedding.valima.venueName}
                </p>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">
                  {wedding.valima.address}
                </p>

                <div className="mt-6 flex flex-col sm:flex-row gap-3">
                  <Button
                    onClick={addValimaToCalendar}
                    size="default"
                    className="flex-1 rounded-full bg-gold text-gold-foreground font-medium shadow-soft hover:bg-gold/90 h-11"
                  >
                    <CalendarPlus className="mr-2 h-4 w-4" />
                    Save Valima
                  </Button>

                  <Button
                    asChild
                    variant="outline"
                    size="default"
                    className="flex-1 rounded-full border-gold/40 text-foreground hover:bg-gold/10 h-11"
                  >
                    <a href={wedding.valima.mapsUrl} target="_blank" rel="noreferrer noopener">
                      <Navigation className="mr-2 h-4 w-4 text-gold" />
                      Get Directions
                    </a>
                  </Button>
                </div>
              </div>
            </motion.div>
          </Reveal>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0">
        <Skyline />
      </div>
    </section>
  );
}
