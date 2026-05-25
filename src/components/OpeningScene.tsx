"use client";

import { motion } from "framer-motion";
import FloatingParticles from "./FloatingParticles";
import { weddingData } from "@/config/weddingData";

/*
 * OPENING SCENE
 * First thing visitors see.
 * Shows couple names + "Open Invitation" button.
 * Edit: names and button text in weddingData.ts
 */

interface OpeningSceneProps {
  onOpen: () => void;
}

export default function OpeningScene({ onOpen }: OpeningSceneProps) {
  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center min-h-screen overflow-hidden"
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 1.2, ease: "easeInOut" }}
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${weddingData.backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cream/90 via-cream/80 to-cream/90" />
      </div>

      {/* Particles */}
      <FloatingParticles count={25} />

      {/* Content */}
      <div className="relative z-10 text-center px-6">
        {/* Top sparkle */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="mb-8"
        >
          <span className="text-champagne-gold/60 text-3xl">✦</span>
        </motion.div>

        {/* Label above names */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="text-champagne-gold/70 font-tajawal text-lg md:text-xl mb-4 tracking-wider"
        >
          دعوة زفاف
        </motion.p>

        {/* Couple Names */}
        <motion.h1
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
          className="font-alexandria font-bold text-5xl md:text-7xl lg:text-8xl text-gradient-gold mb-2 leading-relaxed"
        >
          {weddingData.bride.name}
          <span className="text-champagne-gold/40 mx-3 md:mx-4 text-4xl md:text-5xl">&</span>
          {weddingData.groom.name}
        </motion.h1>

        {/* Decorative line */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="decorative-line-thick my-8"
        />

        {/* Date preview */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
          className="text-gold-dark/60 font-tajawal text-base md:text-lg mb-12"
        >
          ٢٢ يونيو ٢٠٢٦
        </motion.p>

        {/* Open Invitation Button */}
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.8 }}
          whileHover={{ scale: 1.05, boxShadow: "0 10px 40px rgba(201,169,110,0.3)" }}
          whileTap={{ scale: 0.95 }}
          onClick={onOpen}
          className="btn-elegant text-base md:text-lg px-10 md:px-14 py-3.5 md:py-4 glow-border"
        >
          {weddingData.openButtonText}
        </motion.button>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.2 }}
          className="mt-12"
        >
          <span className="text-champagne-gold/30 text-2xl animate-bounce-soft inline-block">↓</span>
        </motion.div>
      </div>
    </motion.div>
  );
}
