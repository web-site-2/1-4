"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/config/weddingData";

/*
 * OUR STORY SECTION
 * Romantic text about the couple's love story.
 * Edit title and lines in weddingData.ts → story
 */

export default function OurStory() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-pink-light/15 to-cream" />

      <div className="relative z-10 section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-champagne-gold/50 text-2xl mb-4 block">✦</span>
          <h2 className="font-alexandria font-bold text-2xl md:text-3xl text-gradient-gold mb-3">
            {weddingData.story.title}
          </h2>
          <div className="decorative-line mb-12" />
        </motion.div>

        <div className="max-w-2xl mx-auto space-y-8">
          {weddingData.story.lines.map((line, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.3 }}
            >
              <p className="font-tajawal text-lg md:text-xl text-gold-dark/70 leading-loose">{line}</p>
              {index < weddingData.story.lines.length - 1 && (
                <div className="mt-8">
                  <span className="text-champagne-gold/30 text-xl">♥</span>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-12"
        >
          <span className="text-champagne-gold/30 text-3xl">✦</span>
        </motion.div>
      </div>
    </section>
  );
}
