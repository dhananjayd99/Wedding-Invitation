"use client";

import { AnimatePresence, motion } from "framer-motion";

interface AnimatedValueProps {
  value: string;
  className?: string;
  direction?: "up" | "down";
}

export function AnimatedValue({
  value,
  className = "",
  direction = "up",
}: AnimatedValueProps) {
  const offset = direction === "up" ? 8 : -8;

  return (
    <span className={`relative inline-flex overflow-hidden ${className}`}>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: offset, opacity: 0, filter: "blur(2px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: -offset, opacity: 0, filter: "blur(2px)" }}
          transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block tabular-nums"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}
