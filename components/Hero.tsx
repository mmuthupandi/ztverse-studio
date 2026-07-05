"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import Threads from "./Threads";

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-center px-6 py-20 text-center overflow-hidden">
      {/* Absolute Logo */}
      <div className="absolute top-8 left-6 md:left-12 z-20 pointer-events-auto">
        <img src="/assets/bg removed zt logo blue.png" alt="ZTverse Studios" className="w-28 md:w-32 h-auto object-contain" />
      </div>

      <div className="absolute inset-0 z-0 pointer-events-auto">
        <Threads
          color={[0.118, 0.482, 0.965]} // Brand Blue: #1E7BF6
          amplitude={2.5}
          distance={0.4}
          enableMouseInteraction
        />
      </div>
      <div className="relative max-w-[1160px] mx-auto z-10 pointer-events-none">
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
          className="font-display font-medium leading-[1.05] tracking-tight relative z-10 mt-5 text-ink"
          style={{ fontSize: "clamp(42px, 6.5vw, 84px)" }}
        >
          Beyond Ideas.
          <br />
          <span className="font-serif italic font-normal text-ink">Beyond Limits.</span>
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
          className="flex gap-3.5 justify-center mt-8 relative z-10 pointer-events-auto"
        >
          <a
            href="#contact"
            className="btn-primary inline-flex items-center gap-1.5 rounded-lg px-6 py-3 text-sm font-semibold"
          >
            Discuss Your Idea <ArrowUpRight size={15} />
          </a>

        </motion.div>

      </div>
    </section>
  );
}
