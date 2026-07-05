"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import ScrollFloat from "./ScrollFloat";

export default function Vision() {
  return (
    <section
      id="studio"
      className="relative w-full min-h-screen flex flex-col justify-center items-center px-6 py-24 bg-bg text-center overflow-hidden"
    >
      {/* Subtle Grid Background */}
      <div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none" 
        style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #cbd5e1 1px, transparent 0)', backgroundSize: '32px 32px' }} 
      />

      {/* Glowing Gradient Orbs */}
      <div className="absolute top-[10%] md:top-1/4 left-[5%] md:left-1/4 w-72 md:w-96 h-72 md:w-96 bg-primary/10 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[10%] md:bottom-1/4 right-[5%] md:right-1/4 w-72 md:w-[28rem] h-72 md:h-[28rem] bg-accent/20 rounded-full blur-[80px] pointer-events-none" />

      {/* Floating Ecosystem Tags */}
      <motion.div 
        className="absolute top-[20%] left-[5%] md:left-[20%] z-10 px-5 py-2.5 rounded-full border border-primary/20 bg-primary/5 text-primary text-sm font-medium backdrop-blur-md shadow-sm"
        animate={{ y: [0, -20, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        Open-Source
      </motion.div>

      <motion.div 
        className="absolute bottom-[25%] right-[5%] md:right-[20%] z-10 px-5 py-2.5 rounded-full border border-secondary/20 bg-secondary/5 text-secondary text-sm font-medium backdrop-blur-md shadow-sm"
        animate={{ y: [0, 20, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 5, delay: 1, repeat: Infinity, ease: "easeInOut" }}
      >
        Commercial Products
      </motion.div>

      <motion.div 
        className="absolute top-[60%] left-[2%] md:left-[15%] z-10 px-5 py-2.5 rounded-full border border-accent/30 bg-accent/10 text-ink text-sm font-medium backdrop-blur-md shadow-sm"
        animate={{ y: [0, -15, 0], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, delay: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        Client Partnerships
      </motion.div>

      <div className="relative z-20 max-w-3xl mx-auto">
        <Reveal>
          <div className="eyebrow mb-4">THE VISION</div>
          <ScrollFloat
            containerClassName="!my-0 mb-6 flex justify-center"
            textClassName="font-display font-bold text-4xl md:text-5xl"
            animationDuration={1}
            ease="back.inOut(2)"
            scrollStart="top bottom-=10%"
            scrub={false}
          >
            From studio to ecosystem.
          </ScrollFloat>
          <p className="text-muted leading-relaxed text-lg md:text-xl max-w-2xl mx-auto">
            We&apos;re building toward a recognizable technology ecosystem —
            not a consulting shop, not a freelance outfit. A product-driven
            company where open-source tools and commercial products live
            alongside client work.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
