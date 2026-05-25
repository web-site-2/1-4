"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { weddingData } from "@/config/weddingData";

/*
 * COUNTDOWN TIMER
 * Live countdown to the wedding date.
 * Edit the date in weddingData.ts → weddingDate
 */

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const calc = (): TimeLeft => {
      const target = new Date(weddingData.weddingDate).getTime();
      const diff   = target - Date.now();
      if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      return {
        days:    Math.floor(diff / 86400000),
        hours:   Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      };
    };

    const timer = setInterval(() => setTimeLeft(calc()), 1000);
    setTimeLeft(calc());
    return () => clearInterval(timer);
  }, []);

  /* Arabic labels — edit here */
  const units = [
    { label: "يوم",    value: timeLeft.days },
    { label: "ساعة",   value: timeLeft.hours },
    { label: "دقيقة",  value: timeLeft.minutes },
    { label: "ثانية",  value: timeLeft.seconds },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.8 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.8, ease: "easeOut" } },
  };

  if (!mounted) return null;

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-pink-light/20 to-cream" />

      <div className="relative z-10 section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-champagne-gold/50 text-2xl mb-4 block">✦</span>
          <h2 className="font-alexandria font-bold text-2xl md:text-3xl text-gradient-gold mb-3">
            العد التنازلي
          </h2>
          <div className="decorative-line mb-12" />
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="flex flex-row items-center justify-center gap-3 md:gap-6"
        >
          {units.map((unit) => (
            <motion.div key={unit.label} variants={itemVariants} className="flex flex-col items-center">
              <div className="glass-card glow-border w-20 h-20 md:w-28 md:h-28 flex flex-col items-center justify-center">
                <motion.span
                  key={unit.value}
                  initial={{ scale: 1.2, opacity: 0.5 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="font-alexandria font-bold text-2xl md:text-4xl text-gradient-gold"
                >
                  {String(unit.value).padStart(2, "0")}
                </motion.span>
              </div>
              <p className="mt-3 font-tajawal text-sm md:text-base text-gold-dark/60 font-medium">
                {unit.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
