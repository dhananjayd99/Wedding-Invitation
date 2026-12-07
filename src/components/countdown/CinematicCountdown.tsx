"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { padUnit } from "@/lib/countdown";
import { useWeddingCountdown } from "./CountdownProvider";
import { AnimatedValue } from "./AnimatedValue";

const CINEMATIC_UNITS = [
  { key: "days" as const, label: "DAYS" },
  { key: "hours" as const, label: "HOURS" },
  { key: "minutes" as const, label: "MINUTES" },
  { key: "seconds" as const, label: "SECONDS" },
];

function BuranshCorner({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      className={`${className} ${flip ? "-scale-x-100" : ""}`}
    >
      <path
        d="M16 196 C48 158, 72 132, 118 96 C140 78, 166 64, 198 52"
        stroke="#8EA894"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.6"
      />
      <ellipse
        cx="58"
        cy="132"
        rx="22"
        ry="7"
        transform="rotate(-38 58 132)"
        fill="#1F3B2E"
        stroke="#8EA894"
        strokeWidth="0.6"
        opacity="0.7"
      />
      <ellipse
        cx="134"
        cy="104"
        rx="20"
        ry="6.5"
        transform="rotate(24 134 104)"
        fill="#1B3328"
        stroke="#8EA894"
        strokeWidth="0.6"
        opacity="0.65"
      />
      <g transform="translate(118 82)">
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-10 -14, -12 -32, 0 -36 C12 -32, 10 -14, 0 0 Z"
            transform={`rotate(${deg})`}
            fill="url(#buranshGrad)"
            opacity="0.9"
          />
        ))}
        <circle cx="0" cy="0" r="5" fill="#F2C86B" opacity="0.92" />
      </g>
      <g transform="translate(166 56) scale(0.68)">
        {[15, 87, 159, 231, 303].map((deg) => (
          <path
            key={deg}
            d="M0 0 C-9 -12, -11 -28, 0 -32 C11 -28, 9 -12, 0 0 Z"
            transform={`rotate(${deg})`}
            fill="url(#buranshGrad)"
            opacity="0.84"
          />
        ))}
        <circle cx="0" cy="0" r="4.5" fill="#F2C86B" opacity="0.92" />
      </g>
      <defs>
        <linearGradient
          id="buranshGrad"
          x1="0"
          y1="-36"
          x2="0"
          y2="0"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E5586E" />
          <stop offset="65%" stopColor="#B8253E" />
          <stop offset="100%" stopColor="#6E1224" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function CinematicCountdown() {
  const sectionRef = useRef<HTMLElement>(null);
  const { mounted, countdown } = useWeddingCountdown();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const mountainParallaxY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const mistX = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      ref={sectionRef}
      id="the-mountains-wait"
      aria-label="Cinematic Wedding Countdown"
      className="relative isolate flex min-h-[88vh] sm:min-h-[94vh] w-full flex-col items-center justify-center overflow-hidden bg-[#081216] px-4 py-24 sm:px-8 sm:py-32 text-[#F8F3EA]"
    >
      {/* Photorealistic Himalayan Mountain Backdrop with Parallax */}
      <motion.div
        style={{ y: mountainParallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-[-8%]"
      >
        <Image
          src="/scenery/himalayas-sunrise.jpg"
          alt="Kumaon Himalayan peaks rising through golden clouds"
          fill
          sizes="100vw"
          className="object-cover object-center brightness-[0.58] contrast-[1.12] saturate-[1.08]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#081216]/85 via-[#081216]/48 to-[#081216]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_55%_at_50%_24%,rgba(234,185,73,0.18),transparent_70%)]" />
      </motion.div>

      {/* Atmospheric drifting Himalayan mist / clouds */}
      <motion.div
        style={{ x: mistX }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-[-10%] bottom-[16%] h-44 sm:h-60 blur-3xl opacity-55 bg-[radial-gradient(ellipse_at_25%_50%,rgba(233,236,235,0.28),transparent_60%),radial-gradient(ellipse_at_72%_45%,rgba(234,185,73,0.14),transparent_58%)] animate-[cloudDrift_24s_ease-in-out_infinite_alternate]"
      />

      {/* Delicate Buransh floral details framing the editorial centerpiece */}
      <BuranshCorner className="pointer-events-none absolute -left-8 top-10 h-40 w-40 sm:left-4 sm:top-12 sm:h-56 sm:w-56 opacity-80" />
      <BuranshCorner
        flip
        className="pointer-events-none absolute -right-8 bottom-10 h-40 w-40 sm:right-4 sm:bottom-12 sm:h-56 sm:w-56 opacity-80"
      />

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-center"
        >
          <span className="inline-flex items-center gap-3 text-[11px] sm:text-xs font-medium uppercase tracking-[0.34em] text-[#EAB949]">
            <span className="h-px w-8 bg-[#EAB949]/60" />
            Kathgodam · 25 January 2027 · 11:00 AM IST
            <span className="h-px w-8 bg-[#EAB949]/60" />
          </span>

          <h2 className="mt-5 font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-[0.06em] text-[#F8F3EA]">
            THE MOUNTAINS ARE WAITING...
          </h2>

          <p className="mt-4 max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-[#E9ECEB]/85 font-light">
            Just a little longer until our families come together to celebrate a
            beautiful beginning.
          </p>
        </motion.div>

        {/* Oversized Editorial Countdown Display */}
        <div className="mt-12 sm:mt-16 w-full">
          {!mounted ? (
            <div className="mx-auto grid max-w-4xl grid-cols-2 gap-y-8 gap-x-4 sm:grid-cols-4 sm:gap-0">
              {CINEMATIC_UNITS.map((unit, idx) => (
                <div
                  key={unit.key}
                  className={`flex flex-col items-center justify-center px-3 py-2 ${
                    idx < CINEMATIC_UNITS.length - 1
                      ? "sm:border-r sm:border-[#EAB949]/20"
                      : ""
                  }`}
                >
                  <span className="font-serif text-5xl sm:text-7xl md:text-8xl font-light tracking-tight text-[#F8F3EA]/70 tabular-nums">
                    --
                  </span>
                  <span className="mt-3 text-[10px] sm:text-xs font-medium uppercase tracking-[0.3em] text-[#EAB949]/85">
                    {unit.label}
                  </span>
                </div>
              ))}
            </div>
          ) : countdown.phase !== "counting" ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7 }}
              role="status"
              aria-live="polite"
              className="mx-auto max-w-3xl rounded-2xl border border-[#EAB949]/35 bg-[#091318]/70 px-6 py-10 sm:px-12 sm:py-14 backdrop-blur-md shadow-[0_20px_70px_rgba(0,0,0,0.45)]"
            >
              <p className="text-xs uppercase tracking-[0.32em] text-[#EAB949]">
                Aayush &amp; Pooja · Kathgodam
              </p>
              <p className="mt-4 font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-[0.06em] text-[#F8F3EA]">
                {countdown.message}
              </p>
              <p className="mt-4 text-sm sm:text-base text-[#E9ECEB]/80">
                {countdown.phase === "celebrating"
                  ? "The dhol-damau echoes across the valley as the Joshi and Pathak families welcome you."
                  : "Thank you for blessing our union beneath the Kumaon sky."}
              </p>
            </motion.div>
          ) : (
            <div
              role="timer"
              aria-label="Cinematic countdown to Swal Pathai"
              className="mx-auto grid max-w-5xl grid-cols-2 gap-y-8 gap-x-2 sm:grid-cols-4 sm:gap-0 rounded-2xl border border-[#F8F3EA]/15 bg-[#091318]/48 px-4 py-8 sm:px-6 sm:py-12 backdrop-blur-md shadow-[0_20px_70px_rgba(0,0,0,0.4)]"
            >
              {CINEMATIC_UNITS.map((unit, idx) => {
                const formatted = padUnit(countdown.units[unit.key]);
                return (
                  <div
                    key={unit.key}
                    className={`flex flex-col items-center justify-center px-2 sm:px-4 ${
                      idx < CINEMATIC_UNITS.length - 1
                        ? "sm:border-r sm:border-[#EAB949]/25"
                        : ""
                    }`}
                  >
                    <AnimatedValue
                      value={formatted}
                      className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[6.25rem] leading-none font-light tracking-tight text-[#F8F3EA]"
                    />
                    <span className="mt-3 sm:mt-4 text-[10px] sm:text-xs font-medium uppercase tracking-[0.32em] text-[#EAB949]">
                      {unit.label}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <p className="mt-10 text-xs tracking-[0.24em] uppercase text-[#E9ECEB]/65">
          Until Swal Pathai at Joshi Bhawan · Nainital Road
        </p>
      </div>
    </section>
  );
}
