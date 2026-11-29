"use client";

import { motion } from "framer-motion";
import { Music, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { wedding } from "@/lib/wedding";

export interface MusicPlayerHandle {
  play: () => void;
  pause: () => void;
  toggle: () => void;
}

export function MusicPlayer({ autoPlay = false }: { autoPlay?: boolean }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    const audio = new Audio(wedding.backgroundAudio);
    audio.loop = true;
    audio.preload = "auto";
    audioRef.current = audio;

    audio.addEventListener("play", () => setIsPlaying(true));
    audio.addEventListener("pause", () => setIsPlaying(false));

    if (autoPlay) {
      audio.play().catch((err) => {
        console.log("Audio autoplay prevented by browser policy:", err);
      });
    }

    return () => {
      audio.pause();
      audio.remove();
    };
  }, []);

  useEffect(() => {
    if (autoPlay && audioRef.current && !isPlaying) {
      audioRef.current.play().catch((e) => console.log("Play failed:", e));
    }
  }, [autoPlay]);

  const toggle = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch((e) => console.log("Play failed:", e));
    }
  };

  return (
    <div className="fixed top-4 right-4 z-[65] pointer-events-auto">
      <motion.button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Mute background music" : "Play background music"}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="flex items-center gap-2 rounded-full border border-gold/40 bg-card/85 px-3.5 py-2 text-xs font-medium text-foreground shadow-soft backdrop-blur-md transition-colors hover:border-gold hover:bg-card"
      >
        {isPlaying ? (
          <>
            <span className="flex items-end gap-[2px] h-3.5 w-3.5">
              <span className="w-1 bg-gold rounded-full animate-bounce h-2" style={{ animationDelay: "0ms" }} />
              <span className="w-1 bg-gold rounded-full animate-bounce h-3.5" style={{ animationDelay: "150ms" }} />
              <span className="w-1 bg-gold rounded-full animate-bounce h-2.5" style={{ animationDelay: "300ms" }} />
            </span>
            <Volume2 className="h-3.5 w-3.5 text-gold" />
            <span className="hidden sm:inline text-[0.7rem] uppercase tracking-wider text-gold font-semibold">
              Music On
            </span>
          </>
        ) : (
          <>
            <VolumeX className="h-3.5 w-3.5 text-muted-foreground" />
            <span className="hidden sm:inline text-[0.7rem] uppercase tracking-wider text-muted-foreground">
              Music Off
            </span>
          </>
        )}
      </motion.button>
    </div>
  );
}
