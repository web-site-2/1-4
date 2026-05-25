"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingData } from "@/config/weddingData";

/*
 * MUSIC BUTTON
 * Floating play/pause button for background music.
 * Replace music: /public/music/wedding-song.mp3
 */

export default function MusicButton() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(weddingData.musicFile);
    audioRef.current.loop   = true;
    audioRef.current.volume = 0.5; // 0.0 – 1.0

    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
    };
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(() => console.log("Audio blocked"));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1 }}
      onClick={toggleMusic}
      className="fixed top-6 left-6 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full
                 glass-card glow-border flex items-center justify-center
                 hover:scale-110 active:scale-95 transition-transform duration-300 cursor-pointer"
      aria-label={isPlaying ? "إيقاف الموسيقى" : "تشغيل الموسيقى"}
    >
      <AnimatePresence mode="wait">
        {isPlaying ? (
          <motion.div
            key="playing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex items-end gap-[3px] h-5"
          >
            {[1, 2, 3].map((bar) => (
              <motion.div
                key={bar}
                className="w-[3px] bg-champagne-gold rounded-full"
                animate={{ height: ["8px", "18px", "8px"] }}
                transition={{ duration: 0.8, repeat: Infinity, delay: bar * 0.15, ease: "easeInOut" }}
              />
            ))}
          </motion.div>
        ) : (
          <motion.span
            key="paused"
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="text-champagne-gold text-lg"
          >
            ♪
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
