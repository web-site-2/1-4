"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { weddingData } from "@/config/weddingData";

/*
 * QR CODE SECTION
 * Shows QR code with a download button.
 * Replace: /public/qr/wedding-qr.png
 */

export default function QRSection() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-cream via-beige/10 to-cream" />

      <div className="relative z-10 section-container text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-champagne-gold/50 text-2xl mb-4 block">✦</span>
          <h2 className="font-alexandria font-bold text-2xl md:text-3xl text-gradient-gold mb-3">
            رمز الدعوة
          </h2>
          <div className="decorative-line mb-12" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="inline-block glass-card glow-border p-8 md:p-10"
        >
          <div className="relative w-48 h-48 md:w-56 md:h-56 mx-auto mb-6
                          rounded-xl overflow-hidden border border-champagne-gold/15">
            <Image
              src={weddingData.qrCode}
              alt="رمز QR للدعوة"
              fill
              className="object-contain p-2"
              sizes="224px"
            />
          </div>

          <p className="font-tajawal text-gold-dark/50 text-sm mb-6">
            امسح الرمز لحفظ الدعوة
          </p>

          <motion.a
            href={weddingData.qrCode}
            download="wedding-invitation-qr.png"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-block btn-elegant text-sm px-8 py-2.5"
          >
            تحميل الرمز
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
