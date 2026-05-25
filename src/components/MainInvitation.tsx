"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { weddingData } from "@/config/weddingData";
import FloatingParticles from "./FloatingParticles";
import { useNotification } from "@/hooks/useNotification";

/*
 * MAIN INVITATION SECTION
 * Shows invitation text + bride & groom photos.
 * Edit text in weddingData.ts
 * Replace images in /public/images/
 */

export default function MainInvitation() {
  useNotification(); // Request notification permission here

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${weddingData.backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cream/95 via-cream/85 to-cream/95" />
      </div>

      <FloatingParticles count={15} />

      <div className="relative z-10 section-container text-center">
        {/* Bismillah */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-champagne-gold/60 font-tajawal text-lg md:text-xl mb-6"
        >
          بسم الله الرحمن الرحيم
        </motion.p>

        {/* Invitation text */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="font-alexandria font-semibold text-2xl md:text-4xl text-gold-dark mb-12 leading-relaxed"
        >
          {weddingData.invitationText}
        </motion.h2>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="decorative-line mb-12"
        />

        {/* Photos */}
        <div className="flex flex-col md:flex-row items-center justify-center gap-8 md:gap-16 mb-12">
          {/* Bride */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-center"
          >
            <div className="relative w-44 h-44 md:w-56 md:h-56 mx-auto mb-4">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-champagne-gold/30 to-soft-pink/30 animate-pulse-soft" />
              <div className="absolute inset-1 rounded-full overflow-hidden border-2 border-champagne-gold/30">
                <Image
                  src={weddingData.bride.image}
                  alt={weddingData.bride.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 176px, 224px"
                />
              </div>
            </div>
            <p className="font-alexandria font-bold text-2xl md:text-3xl text-gradient-gold">
              {weddingData.bride.name}
            </p>
          </motion.div>

          {/* Heart */}
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1.3 }}
            className="text-4xl md:text-5xl text-champagne-gold/50 animate-pulse-soft"
          >
            ♥
          </motion.div>

          {/* Groom */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 1 }}
            className="text-center"
          >
            <div className="relative w-44 h-44 md:w-56 md:h-56 mx-auto mb-4">
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-champagne-gold/30 to-soft-pink/30 animate-pulse-soft" />
              <div className="absolute inset-1 rounded-full overflow-hidden border-2 border-champagne-gold/30">
                <Image
                  src={weddingData.groom.image}
                  alt={weddingData.groom.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 176px, 224px"
                />
              </div>
            </div>
            <p className="font-alexandria font-bold text-2xl md:text-3xl text-gradient-gold">
              {weddingData.groom.name}
            </p>
          </motion.div>
        </div>

        {/* Combined names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.6 }}
        >
          <h3 className="font-alexandria font-bold text-3xl md:text-5xl text-gradient-gold">
            {weddingData.bride.name}
            <span className="text-champagne-gold/40 mx-2">&</span>
            {weddingData.groom.name}
          </h3>
        </motion.div>
      </div>
    </section>
  );
}
