"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import ZetaWave from "./ZetaWave";
import Lightfall from "./Lightfall";

export default function Hero() {
  return (
    <section className="relative w-full mx-auto px-6 pt-28 pb-20 text-center overflow-hidden">
      <div className="absolute inset-0 z-0 pointer-events-auto">
        <Lightfall
          colors={['#A6C8FF', '#5227FF', '#FF9FFC']}
          backgroundColor="#050505" // Dark background to match site theme
          speed={0.5}
          streakCount={2}
          streakWidth={1}
          streakLength={1}
          glow={1}
          density={0.6}
          twinkle={1}
          zoom={3}
          backgroundGlow={0.5}
          opacity={1}
          mouseInteraction
          mouseStrength={0.5}
          mouseRadius={1}
        />
      </div>
      <div className="relative max-w-[1160px] mx-auto z-10">

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="eyebrow relative z-10"
      >
        ZTVERSE STUDIOS — DIGITAL PRODUCT STUDIO
      </motion.div>

      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.1 }}
        className="font-display font-bold leading-[1.05] tracking-tight relative z-10 mt-5"
        style={{ fontSize: "clamp(38px, 6vw, 74px)" }}
      >
        Beyond Ideas.
        <br />
        <span className="text-gradient">Beyond Limits.</span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="text-muted text-lg max-w-[560px] mx-auto mt-6 leading-relaxed relative z-10"
      >
        A technology and digital product studio building websites,
        applications, games, and experiences for the next generation of the
        internet.
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.3 }}
        className="flex gap-3.5 justify-center mt-8 relative z-10"
      >
        <a
          href="#contact"
          className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-6 py-3 text-sm font-semibold"
        >
          Book a Consultation <ArrowUpRight size={15} />
        </a>
        <a
          href="#services"
          className="btn-ghost inline-flex items-center rounded-lg px-6 py-3 text-sm font-semibold"
        >
          View Our Work
        </a>
      </motion.div>

      <div className="mt-16">
        <ZetaWave />
      </div>
      </div>
    </section>
  );
}
