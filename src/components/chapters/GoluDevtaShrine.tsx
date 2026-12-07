"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Bell, Sparkles } from "lucide-react";
import { playBrassTempleBell } from "@/lib/hill-audio";

export function GoluDevtaShrine() {
  const prefersReducedMotion = useReducedMotion();
  const [bellCount, setBellCount] = useState<number>(108);
  const [swingKey, setSwingKey] = useState(0);
  const [ringing, setRinging] = useState(false);

  useEffect(() => {
    let active = true;
    fetch("/api/bells", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { bellCount?: number } | null) => {
        if (!active || !data) return;
        if (typeof data.bellCount === "number") setBellCount(data.bellCount);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  async function handleRingBell() {
    playBrassTempleBell();
    setSwingKey((prev) => prev + 1);
    setRinging(true);
    window.setTimeout(() => setRinging(false), 1200);

    try {
      const res = await fetch("/api/bells", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({}),
      });
      if (res.ok) {
        const data = (await res.json()) as { bellCount: number };
        setBellCount(data.bellCount);
      }
    } catch {
      setBellCount((prev) => prev + 1);
    }
  }

  return (
    <section
      id="golu-shrine"
      className="relative overflow-hidden bg-[#121916] px-4 py-24 sm:px-8 sm:py-32 text-[#F8F3EA]"
    >
      {/* Warm temple diya & brass glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_70%_55%_at_50%_45%,rgba(234,185,73,0.16),rgba(141,24,27,0.1)_48%,rgba(12,18,15,0.98)_86%)]"
      />

      <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center text-center">
        <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#EAB949]">
          Sacred Tradition · Chitai Golu Devta
        </span>
        <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#F8F3EA]">
          Ring a Bell of Blessings
        </h2>
        <p className="mt-4 max-w-xl text-sm sm:text-base text-[#E9ECEB]/75">
          In Kumaon, devotees ring brass temple bells at Golu Devta’s
          courtyard for auspicious beginnings. Tap the bell below to send a
          warm chime and blessing for Aayush &amp; Pooja.
        </p>

        {/* Centered Interactive Brass Bell Shrine */}
        <div className="mt-12 relative flex flex-col items-center rounded-3xl border border-[#EAB949]/30 bg-[#0A100E]/85 px-10 py-12 shadow-[0_24px_70px_rgba(0,0,0,0.5)] backdrop-blur-md w-full max-w-md">
          <div
            aria-hidden="true"
            className="h-1.5 w-36 rounded-full bg-gradient-to-r from-[#8D181B] via-[#EAB949] to-[#8D181B]"
          />

          <motion.button
            key={swingKey}
            type="button"
            onClick={() => void handleRingBell()}
            aria-label="Ring the brass temple bell for Aayush and Pooja"
            initial={prefersReducedMotion ? false : { rotate: 0 }}
            animate={
              swingKey > 0 && !prefersReducedMotion
                ? { rotate: [0, -16, 14, -9, 6, -3, 0] }
                : { rotate: 0 }
            }
            transition={{ duration: 1.5, ease: "easeOut" }}
            style={{ transformOrigin: "top center" }}
            className="group relative mt-1 cursor-pointer focus:outline-none"
          >
            {ringing && !prefersReducedMotion && (
              <motion.span
                initial={{ scale: 0.7, opacity: 0.85 }}
                animate={{ scale: 1.9, opacity: 0 }}
                transition={{ duration: 1.1, ease: "easeOut" }}
                className="pointer-events-none absolute inset-6 rounded-full border-2 border-[#EAB949]"
              />
            )}

            <svg
              viewBox="0 0 160 190"
              className="h-48 w-44 drop-shadow-[0_14px_26px_rgba(234,185,73,0.22)] transition-transform group-hover:scale-[1.03]"
              fill="none"
            >
              <line
                x1="80"
                y1="0"
                x2="80"
                y2="34"
                stroke="#9A2A1D"
                strokeWidth="4"
              />
              <circle
                cx="80"
                cy="38"
                r="7"
                stroke="#F2C86B"
                strokeWidth="3"
                fill="#6B480C"
              />
              <defs>
                <linearGradient id="brassBellGrad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#FFF0B8" />
                  <stop offset="35%" stopColor="#E6B245" />
                  <stop offset="75%" stopColor="#9E6D18" />
                  <stop offset="100%" stopColor="#5E3E09" />
                </linearGradient>
              </defs>
              <path
                d="M80 44 C56 44, 44 68, 40 104 C37 126, 26 140, 20 148 L140 148 C134 140, 123 126, 120 104 C116 68, 104 44, 80 44 Z"
                fill="url(#brassBellGrad)"
                stroke="#FCE29C"
                strokeWidth="1.5"
              />
              <path
                d="M43 106 Q80 112 117 106"
                stroke="#5E3E09"
                strokeWidth="1.8"
                opacity="0.7"
              />
              <path
                d="M31 138 Q80 145 129 138"
                stroke="#5E3E09"
                strokeWidth="2"
                opacity="0.75"
              />
              <circle
                cx="80"
                cy="156"
                r="9"
                fill="#C58B28"
                stroke="#FCE29C"
                strokeWidth="1.2"
              />
            </svg>
          </motion.button>

          <button
            type="button"
            onClick={() => void handleRingBell()}
            className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#EAB949] px-7 py-3 text-xs font-semibold uppercase tracking-[0.22em] text-[#0A100E] shadow-lg transition-colors hover:bg-[#F8F3EA]"
          >
            <Bell className="h-4 w-4" />
            Ring the Brass Bell
          </button>

          <div className="mt-6 flex items-center gap-2 text-xs text-[#EAB949]">
            <Sparkles className="h-3.5 w-3.5" />
            <span className="font-serif text-xl text-[#F8F3EA] tabular-nums">
              {bellCount}
            </span>
            <span className="uppercase tracking-[0.18em] text-[10px] text-[#E9ECEB]/75">
              Bells Rung with Blessings
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
