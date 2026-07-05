"use client";

import { motion } from "framer-motion";

export default function ZetaWave({ className = "" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 600 60"
      width="100%"
      height="60"
      preserveAspectRatio="none"
    >
      <motion.path
        d="M0,30 L120,30 L160,8 L220,52 L280,8 L340,52 L400,30 L600,30"
        fill="none"
        stroke="url(#zwave)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 2, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
      <defs>
        <linearGradient id="zwave" x1="0" y1="0" x2="600" y2="0" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#7C6BFF" />
          <stop offset="100%" stopColor="#29F1D9" />
        </linearGradient>
      </defs>
    </svg>
  );
}
