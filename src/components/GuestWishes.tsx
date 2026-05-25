"use client";

import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { weddingData } from "@/config/weddingData";
import { emailjsConfig } from "@/config/emailjsConfig";

/*
 * GUEST WISHES SECTION
 * Guests can send messages via EmailJS.
 * Configure keys in /src/config/emailjsConfig.ts
 */

type Status = "idle" | "sending" | "success" | "error";

export default function GuestWishes() {
  const [name, setName]       = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus]   = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;

    setStatus("sending");

    try {
      const emailjs = (await import("@emailjs/browser")).default;
      await emailjs.send(
        emailjsConfig.serviceId,
        emailjsConfig.templateId,
        { from_name: name, message },
        emailjsConfig.publicKey
      );
      setStatus("success");
      setName("");
      setMessage("");
    } catch (err) {
      console.error(err);
      setStatus("error");
    } finally {
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-pink-light/15 to-cream" />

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
            {weddingData.wishesForm.title}
          </h2>
          <div className="decorative-line" />
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="max-w-lg mx-auto glass-card glow-border p-8 md:p-10"
        >
          <div className="mb-5">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={weddingData.wishesForm.namePlaceholder}
              required
              className="w-full bg-white/50 border border-champagne-gold/20 rounded-xl
                         px-5 py-3.5 font-tajawal text-gold-dark/80 placeholder:text-gold-dark/30
                         focus:outline-none focus:border-champagne-gold/50 focus:ring-2
                         focus:ring-champagne-gold/10 transition-all duration-300"
            />
          </div>

          <div className="mb-6">
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={weddingData.wishesForm.messagePlaceholder}
              required
              rows={4}
              className="w-full bg-white/50 border border-champagne-gold/20 rounded-xl
                         px-5 py-3.5 font-tajawal text-gold-dark/80 placeholder:text-gold-dark/30
                         focus:outline-none focus:border-champagne-gold/50 focus:ring-2
                         focus:ring-champagne-gold/10 transition-all duration-300 resize-none"
            />
          </div>

          <motion.button
            type="submit"
            disabled={status === "sending"}
            whileHover={{ scale: status === "sending" ? 1 : 1.03 }}
            whileTap={{ scale: status === "sending" ? 1 : 0.97 }}
            className={`w-full btn-elegant text-base py-3.5 ${status === "sending" ? "opacity-70 cursor-wait" : ""}`}
          >
            {status === "sending" ? "جاري الإرسال..." : weddingData.wishesForm.submitButton}
          </motion.button>

          <AnimatePresence>
            {status === "success" && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-center font-tajawal text-green-600/80 text-sm"
              >
                {weddingData.wishesForm.successMessage}
              </motion.p>
            )}
            {status === "error" && (
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-4 text-center font-tajawal text-red-400/80 text-sm"
              >
                {weddingData.wishesForm.errorMessage}
              </motion.p>
            )}
          </AnimatePresence>
        </motion.form>
      </div>
    </section>
  );
}
