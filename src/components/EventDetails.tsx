"use client";

import { motion } from "framer-motion";
import { weddingData } from "@/config/weddingData";

/*
 * EVENT DETAILS
 * Two event cards with date, time, venue, and Maps link.
 * Edit all details in weddingData.ts → events array
 */

export default function EventDetails() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.3, delayChildren: 0.2 } },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-beige/10 to-cream" />

      <div className="relative z-10 section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <span className="text-champagne-gold/50 text-2xl mb-4 block">✦</span>
          <h2 className="font-alexandria font-bold text-2xl md:text-3xl text-gradient-gold mb-3">
            تفاصيل الحفل
          </h2>
          <div className="decorative-line" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {weddingData.events.map((event, index) => (
            <motion.div
              key={index}
              variants={cardVariants}
              whileHover={{ y: -5, transition: { duration: 0.3 } }}
              className="glass-card glow-border p-8 md:p-10 text-center"
            >
              <h3 className="font-alexandria font-bold text-xl md:text-2xl text-gradient-gold mb-2">
                {event.title}
              </h3>
              <p className="font-tajawal text-gold-dark/50 text-sm mb-6">{event.subtitle}</p>

              <div className="decorative-line mb-6" />

              <div className="space-y-3 mb-8">
                {[
                  { icon: "📅", text: event.date },
                  { icon: "🕐", text: event.time },
                  { icon: "💍", text: event.details },
                  { icon: "📍", text: event.venue },
                ].map((row, i) => (
                  <div key={i} className="flex items-center justify-center gap-3">
                    <span className="text-champagne-gold text-lg">{row.icon}</span>
                    <p className="font-tajawal text-gold-dark/80 text-base md:text-lg">{row.text}</p>
                  </div>
                ))}
              </div>

              <motion.a
                href={event.mapsLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block btn-elegant text-sm px-8 py-2.5"
              >
                افتح في الخريطة
              </motion.a>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
