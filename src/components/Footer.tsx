"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/config/weddingData";

/*
 * FOOTER
 * Edit text in weddingData.ts → footer
 */

export default function Footer() {
  return (
    <footer className="relative py-16 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-beige/30 to-cream" />

      <div className="relative z-10 text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="decorative-line-thick mb-8" />
          <p className="font-tajawal text-gold-dark/50 text-lg mb-3">
            {weddingData.footer.text}
          </p>
          <p className="font-alexandria font-bold text-2xl text-gradient-gold mb-6">
            {weddingData.footer.copyright}
          </p>
          <span className="text-champagne-gold/40 text-2xl">♥</span>
          <p className="mt-6 font-tajawal text-gold-dark/20 text-xs">صُمم بكل حب 💕</p>
        </motion.div>
      </div>
    </footer>
  );
}
