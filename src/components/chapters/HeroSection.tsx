"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { ArrowDown, FastForward, MapPin } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { CompactHeroCountdown } from "@/components/countdown/CompactHeroCountdown";
import { BuranshPetals } from "@/components/artwork/BuranshPetals";

type IntroStage = "aerial" | "clouds" | "village" | "revealed";

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const [skipped, setSkipped] = useState(false);
  const [stage, setStage] = useState<IntroStage>("aerial");

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fgParallaxY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    if (prefersReducedMotion || skipped) {
      return;
    }

    const t1 = window.setTimeout(() => setStage("clouds"), 1900);
    const t2 = window.setTimeout(() => setStage("village"), 3900);
    const t3 = window.setTimeout(() => setStage("revealed"), 5800);

    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [prefersReducedMotion, skipped]);

  const effectiveStage: IntroStage =
    prefersReducedMotion || skipped ? "revealed" : stage;

  const isRevealed = effectiveStage === "revealed";
  const showVillage =
    effectiveStage === "village" || effectiveStage === "revealed";
  const showClouds =
    effectiveStage === "clouds" ||
    effectiveStage === "village" ||
    effectiveStage === "revealed";

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative isolate flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#070E12] px-4 pt-24 pb-16 sm:px-8 text-[#F8F3EA]"
    >
      {/* 1. Photorealistic Multi-Layer Cinematic Landscape */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Plate 1: Wide Aerial Snow-Clad Himalayan Peaks & Cloud Valley */}
        <motion.div
          initial={prefersReducedMotion ? false : { scale: 1.0, opacity: 1 }}
          animate={
            prefersReducedMotion
              ? { scale: 1.04, opacity: showVillage ? 0.25 : 1 }
              : {
                  scale: showClouds ? 1.14 : 1.04,
                  opacity: showVillage ? 0.18 : 1,
                }
          }
          transition={{ duration: 4.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/scenery/kumaon-valleys.jpg"
            alt="Aerial panoramic view of snow-covered Kumaon Himalayan ranges and valley clouds"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.82] contrast-[1.08] saturate-[1.08]"
          />
        </motion.div>

        {/* Plate 2: Golden Sunrise Breaking Over Nanda Devi & Sea of Clouds */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.02 }}
          animate={{
            opacity: showClouds ? (isRevealed ? 0.55 : 0.85) : 0,
            scale: showVillage ? 1.1 : 1.04,
          }}
          transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <Image
            src="/scenery/himalayas-sunrise.jpg"
            alt="Golden sunrise glowing behind Himalayan peaks and sea of clouds"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center brightness-[0.86] contrast-[1.1] saturate-[1.18]"
          />
        </motion.div>

        {/* Plate 3: Kumaon Foothills & Traditional Village Reveal in Golden Sunrise */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 1.06 }}
          animate={{
            opacity: showVillage ? (isRevealed ? 0.62 : 0.88) : 0,
            scale: isRevealed ? 1.02 : 1.08,
          }}
          transition={{ duration: 2.8, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0 mix-blend-lighten"
        >
          <Image
            src="/scenery/kumaon-village.jpg"
            alt="Kumaon hillside ridges bathed in golden morning sunbeams"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[50%_22%] brightness-[0.8] contrast-[1.06]"
          />
        </motion.div>

        {/* Traditional Kumaoni Stone Bakhal House Soft Vignette Blend */}
        <motion.div
          initial={false}
          animate={{ opacity: showVillage ? 0.24 : 0 }}
          transition={{ duration: 2.6 }}
          className="absolute inset-x-0 bottom-0 h-[44vh]"
          style={{
            maskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.35) 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to top, rgba(0,0,0,0.85) 10%, rgba(0,0,0,0.35) 55%, transparent 100%)",
          }}
        >
          <Image
            src="/scenery/uttarakhand-stone-home.jpg"
            alt="Traditional stone and carved wood Kumaoni house"
            fill
            sizes="100vw"
            className="object-cover object-center sepia-[0.22] contrast-[1.08]"
          />
        </motion.div>

        {/* Volumetric Golden Sunrise Light Rays */}
        <motion.div
          initial={false}
          animate={{ opacity: showClouds ? 0.72 : 0.25 }}
          transition={{ duration: 2.5 }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_64%_26%,rgba(246,193,92,0.32),rgba(209,118,52,0.12)_42%,transparent_72%)]"
        />

        {/* Drifting Atmospheric Cloud & Mist Layers */}
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: ["-5%", "5%", "-5%"], opacity: [0.38, 0.62, 0.38] }
          }
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-x-[-15%] top-[34%] h-64 blur-3xl bg-[radial-gradient(ellipse_at_30%_50%,rgba(248,243,234,0.28),transparent_62%),radial-gradient(ellipse_at_72%_45%,rgba(234,185,73,0.16),transparent_60%)]"
        />
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { x: ["6%", "-6%", "6%"], opacity: [0.3, 0.55, 0.3] }
          }
          transition={{ duration: 34, repeat: Infinity, ease: "easeInOut" }}
          className="absolute inset-x-[-15%] bottom-[12%] h-56 blur-3xl bg-[radial-gradient(ellipse_at_50%_60%,rgba(225,235,238,0.26),transparent_68%)]"
        />

        {/* Distant Silhouetted Himalayan Birds Gliding Across Sunrise */}
        {!prefersReducedMotion && (
          <motion.svg
            viewBox="0 0 600 180"
            className="absolute left-[14%] top-[24%] h-24 w-72 sm:h-32 sm:w-96 opacity-55"
            initial={{ x: -30, y: 14, opacity: 0 }}
            animate={{
              x: showClouds ? [0, 48, 86] : -30,
              y: showClouds ? [0, -10, -18] : 14,
              opacity: showClouds ? [0, 0.6, 0.4] : 0,
            }}
            transition={{ duration: 14, ease: "easeOut" }}
          >
            {[
              { x: 90, y: 80, s: 1 },
              { x: 130, y: 66, s: 0.8 },
              { x: 165, y: 92, s: 0.72 },
              { x: 205, y: 58, s: 0.65 },
              { x: 245, y: 74, s: 0.55 },
            ].map((b, i) => (
              <path
                key={i}
                d={`M${b.x - 10 * b.s} ${b.y} Q${b.x - 4 * b.s} ${
                  b.y - 6 * b.s
                } ${b.x} ${b.y} Q${b.x + 4 * b.s} ${b.y - 6 * b.s} ${
                  b.x + 10 * b.s
                } ${b.y}`}
                stroke="#1B1917"
                strokeWidth="1.6"
                strokeLinecap="round"
                fill="none"
              />
            ))}
          </motion.svg>
        )}

        {/* Cinematic Film Grading & Edge Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#070E12]/72 via-[#070E12]/36 to-[#070E12]/88" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_38%,rgba(7,14,18,0.68)_100%)]" />
      </motion.div>

      {/* Foreground Real Buransh (Rhododendron) Corner Accent with Subtle Parallax */}
      <motion.div
        style={prefersReducedMotion ? undefined : { y: fgParallaxY }}
        aria-hidden="true"
        initial={false}
        animate={{ opacity: showVillage ? 0.52 : 0 }}
        transition={{ duration: 2.2 }}
        className="pointer-events-none absolute -bottom-6 -left-6 h-48 w-64 sm:h-64 sm:w-80 overflow-hidden"
      >
        <div
          className="relative h-full w-full"
          style={{
            maskImage:
              "radial-gradient(circle at 20% 85%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.35) 55%, transparent 78%)",
            WebkitMaskImage:
              "radial-gradient(circle at 20% 85%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.35) 55%, transparent 78%)",
          }}
        >
          <Image
            src="/scenery/buransh-bloom.jpg"
            alt="Crimson Himalayan Buransh blossoms in Uttarakhand"
            fill
            sizes="320px"
            className="object-cover object-center saturate-[1.15] brightness-[0.85]"
          />
        </div>
      </motion.div>

      {/* Subtle Drifting Crimson Buransh Petals */}
      {isRevealed && <BuranshPetals />}

      {/* Ambient Intro Scene Caption (Before Full Title Reveal) */}
      <AnimatePresence>
        {!isRevealed && (
          <motion.div
            key="intro-stage-caption"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.7 }}
            className="relative z-10 flex flex-col items-center text-center pointer-events-none"
          >
            <p className="text-[11px] sm:text-xs uppercase tracking-[0.42em] text-[#EAB949]/90">
              {effectiveStage === "aerial" && "High Above Kumaon"}
              {effectiveStage === "clouds" && "Through The Morning Mist"}
              {effectiveStage === "village" && "A Hillside Awakens At Dawn"}
            </p>
            <p className="mt-3 font-serif italic text-xl sm:text-2xl text-[#F8F3EA]/90">
              {effectiveStage === "aerial" &&
                "Where snow-clad peaks guard timeless stories"}
              {effectiveStage === "clouds" &&
                "Sunrise touches the valleys of Uttarakhand"}
              {effectiveStage === "village" &&
                "Stone hearths, cedar ridges & crimson Buransh"}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Skip Intro Button (Visible while intro plays) */}
      <AnimatePresence>
        {!isRevealed && (
          <motion.button
            type="button"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSkipped(true)}
            className="no-print fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full border border-[#F8F3EA]/30 bg-[#070E12]/70 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.22em] text-[#F8F3EA] backdrop-blur-md transition-colors hover:border-[#EAB949] hover:text-[#EAB949]"
          >
            Skip Intro
            <FastForward className="h-3.5 w-3.5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Main Wedding Title, Groom & Bride, Compact Countdown & Enter Button */}
      <motion.div
        style={prefersReducedMotion ? undefined : { opacity: contentOpacity }}
        initial={false}
        animate={
          isRevealed
            ? { opacity: 1, y: 0, pointerEvents: "auto" }
            : { opacity: 0, y: 20, pointerEvents: "none" }
        }
        transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto flex max-w-4xl flex-col items-center text-center"
      >
        {/* Sacred Ganesh Emblem right above एक पहाड़ी कहानी */}
        <div className="mb-3 flex justify-center">
          <Image
            src="/photos/ganesh-emblem.png"
            alt="Sacred Lord Ganesh emblem"
            width={594}
            height={752}
            priority
            className="h-12 w-auto sm:h-14 drop-shadow-[0_4px_18px_rgba(234,185,73,0.38)]"
          />
        </div>

        <div className="flex items-center gap-3 text-[#EAB949]">
          <span className="h-px w-8 bg-[#EAB949]/65" />
          <span className="font-[family-name:var(--font-devanagari)] text-xs sm:text-sm tracking-widest">
            {WEDDING_CONFIG.devanagariTitle}
          </span>
          <span className="h-px w-8 bg-[#EAB949]/65" />
        </div>

        <p className="mt-3 text-xs sm:text-sm font-semibold uppercase tracking-[0.42em] text-[#EAB949]">
          {WEDDING_CONFIG.brandTitle}
        </p>

        <p className="mt-2 font-serif italic text-base sm:text-xl text-[#F8F3EA]/90 tracking-wide">
          {WEDDING_CONFIG.heroTagline}
        </p>

        {/* Groom's Name FIRST, then Bride's Name */}
        <h1 className="mt-6 font-serif text-5xl sm:text-7xl md:text-8xl font-light tracking-[0.04em] leading-[1.02] text-[#F8F3EA] drop-shadow-[0_6px_28px_rgba(0,0,0,0.45)]">
          {WEDDING_CONFIG.couple.groom.firstName}
          <span className="mx-3 sm:mx-5 font-serif italic font-light text-[#EAB949]">
            &amp;
          </span>
          {WEDDING_CONFIG.couple.bride.firstName}
        </h1>

        <p className="mt-3 font-serif text-lg sm:text-2xl italic text-[#F8F3EA]/85 tracking-wide">
          {WEDDING_CONFIG.couple.groom.fullName} ·{" "}
          {WEDDING_CONFIG.couple.bride.fullName}
        </p>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#E9ECEB]/90">
          <span>{WEDDING_CONFIG.weddingDatesDisplay}</span>
          <span aria-hidden="true" className="text-[#EAB949]">
            •
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 text-[#EAB949]" />
            {WEDDING_CONFIG.locationDisplay}
          </span>
        </div>

        {/* 1. COMPACT HERO COUNTDOWN — Directly below couple details */}
        <div className="mt-7 sm:mt-9 w-full flex justify-center">
          <CompactHeroCountdown />
        </div>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#chapter-01"
            className="group inline-flex items-center gap-2.5 rounded-full border border-[#EAB949]/70 bg-[#EAB949] px-7 py-3 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#070E12] shadow-[0_12px_36px_rgba(234,185,73,0.28)] transition-all hover:bg-[#F8F3EA] hover:border-[#F8F3EA]"
          >
            Enter The Celebration
            <ArrowDown className="h-3.5 w-3.5 transition-transform group-hover:translate-y-0.5" />
          </a>
        </div>
      </motion.div>
    </section>
  );
}
