"use client";

import { motion, useReducedMotion } from "framer-motion";

const PETALS = [
  { left: "8%", delay: 0, duration: 15, size: 16, driftX: 48, rotate: 140 },
  { left: "24%", delay: 3.5, duration: 18, size: 13, driftX: -36, rotate: 210 },
  { left: "46%", delay: 1.5, duration: 16, size: 15, driftX: 54, rotate: 170 },
  { left: "68%", delay: 5, duration: 19, size: 14, driftX: -44, rotate: 240 },
  { left: "84%", delay: 2.2, duration: 17, size: 17, driftX: 38, rotate: 160 },
  { left: "93%", delay: 6.5, duration: 20, size: 12, driftX: -52, rotate: 190 },
];

/**
 * Lightweight GPU-composited crimson Buransh petals drifting softly across
 * the Himalayan hero. Automatically disabled when prefers-reduced-motion is set.
 */
export function BuranshPetals() {
  const prefersReducedMotion = useReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none absolute inset-0 overflow-hidden z-[5]"
    >
      {PETALS.map((petal, idx) => (
        <motion.svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            left: petal.left,
            width: petal.size,
            height: petal.size,
          }}
          className="absolute -top-8 opacity-0"
          animate={{
            y: ["0vh", "108vh"],
            x: [0, petal.driftX, petal.driftX * 0.4],
            rotate: [0, petal.rotate],
            opacity: [0, 0.72, 0.65, 0],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <path
            d="M12 2 C7 6, 4 13, 12 22 C20 13, 17 6, 12 2 Z"
            fill={idx % 2 === 0 ? "#C42B43" : "#E14B62"}
            fillOpacity="0.82"
          />
        </motion.svg>
      ))}
    </div>
  );
}
