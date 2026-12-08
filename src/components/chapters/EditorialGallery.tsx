"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Pause,
  Play,
  X,
} from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";

const AUTO_SCROLL_MS = 4500;

export function EditorialGallery() {
  const photos = WEDDING_CONFIG.photos;
  const prefersReducedMotion = useReducedMotion();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % photos.length);
  }, [photos.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + photos.length) % photos.length);
  }, [photos.length]);

  // Automatic timed scroller every 4.5s (pauses on hover, user pause, lightbox, or reduced motion)
  useEffect(() => {
    if (prefersReducedMotion || isPaused || lightboxIndex !== null) {
      return;
    }

    const timer = window.setInterval(goNext, AUTO_SCROLL_MS);
    return () => window.clearInterval(timer);
  }, [goNext, isPaused, lightboxIndex, prefersReducedMotion]);

  // Keyboard navigation in lightbox
  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev + 1) % photos.length
        );
      }
      if (e.key === "ArrowLeft") {
        setLightboxIndex((prev) =>
          prev === null ? 0 : (prev - 1 + photos.length) % photos.length
        );
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [lightboxIndex, photos.length]);

  const activePhoto = photos[activeIndex];

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#0B1215] px-4 py-24 sm:px-8 sm:py-32 text-[#F8F3EA]"
    >
      <div className="mx-auto max-w-5xl">
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#EAB949]">
            Chapter 04
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F8F3EA]">
            Editorial Portraits
          </h2>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#E9ECEB]/75">
            Quiet glances, golden twilight, and laughter shared between{" "}
            {WEDDING_CONFIG.couple.groom.firstName} &amp;{" "}
            {WEDDING_CONFIG.couple.bride.firstName}.
          </p>
        </div>

        {/* Auto-advancing Editorial Scroller Stage */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-12"
        >
          <div className="relative overflow-hidden rounded-3xl border border-[#EAB949]/25 bg-[#070C0F] shadow-[0_28px_80px_rgba(0,0,0,0.55)]">
            {/* Main portrait viewport */}
            <div className="relative h-[56vh] min-h-[360px] max-h-[640px] w-full overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePhoto.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: 36, scale: 1.02 }
                  }
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, x: -36 }
                  }
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {/* Soft blurred ambient backdrop fill so portrait & landscape both feel edge-to-edge */}
                  <Image
                    src={activePhoto.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="100vw"
                    className="object-cover scale-110 blur-2xl opacity-30 brightness-50"
                  />
                  {/* Crisp full-frame photograph */}
                  <Image
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    fill
                    priority={activeIndex === 0}
                    sizes="(max-width: 1024px) 100vw, 960px"
                    className="object-contain object-center p-2 sm:p-4"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Soft bottom gradient for caption legibility */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#070C0F]/92 via-[#070C0F]/45 to-transparent" />

              {/* Left / Right scroller controls */}
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous portrait"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F3EA]/25 bg-[#070C0F]/65 text-[#F8F3EA] backdrop-blur-md transition-colors hover:border-[#EAB949] hover:text-[#EAB949]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next portrait"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 flex h-10 w-10 items-center justify-center rounded-full border border-[#F8F3EA]/25 bg-[#070C0F]/65 text-[#F8F3EA] backdrop-blur-md transition-colors hover:border-[#EAB949] hover:text-[#EAB949]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Bottom caption + fullscreen + auto-play status */}
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 px-5 py-4 sm:px-8 sm:py-6">
                <div>
                  <span className="text-[10px] uppercase tracking-[0.28em] text-[#EAB949]">
                    0{activeIndex + 1} / 0{photos.length} · {activePhoto.chapter}
                  </span>
                  <p className="mt-1 font-serif italic text-lg sm:text-2xl text-[#F8F3EA]">
                    {activePhoto.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setIsPaused((prev) => !prev)}
                    aria-label={isPaused ? "Resume auto-scroll" : "Pause auto-scroll"}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F3EA]/25 bg-[#070C0F]/70 text-[#F8F3EA] backdrop-blur-md transition-colors hover:border-[#EAB949] hover:text-[#EAB949]"
                  >
                    {isPaused ? (
                      <Play className="h-4 w-4" />
                    ) : (
                      <Pause className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(activeIndex)}
                    aria-label="Open portrait fullscreen"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#F8F3EA]/25 bg-[#070C0F]/70 text-[#F8F3EA] backdrop-blur-md transition-colors hover:border-[#EAB949] hover:text-[#EAB949]"
                  >
                    <Expand className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Subtle timed auto-scroll progress indicator */}
            {!prefersReducedMotion && !isPaused && lightboxIndex === null && (
              <div className="h-0.5 w-full bg-[#F8F3EA]/10 overflow-hidden">
                <motion.div
                  key={`progress-${activeIndex}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: AUTO_SCROLL_MS / 1000,
                    ease: "linear",
                  }}
                  style={{ transformOrigin: "left" }}
                  className="h-full w-full bg-gradient-to-r from-[#D99B26] to-[#EAB949]"
                />
              </div>
            )}
          </div>

          {/* Interactive Thumbnail Filmstrip */}
          <div className="mt-5 grid grid-cols-6 gap-2.5 sm:gap-3">
            {photos.map((photo, index) => {
              const isSelected = index === activeIndex;
              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View portrait ${index + 1}: ${photo.caption}`}
                  className={`group relative aspect-[4/3] overflow-hidden rounded-xl border transition-all focus:outline-none ${
                    isSelected
                      ? "border-[#EAB949] ring-2 ring-[#EAB949]/40 opacity-100 scale-[1.02]"
                      : "border-[#F8F3EA]/15 opacity-55 hover:opacity-90"
                  }`}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes="160px"
                    className="object-cover object-top"
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#060C0E]/92 p-4 backdrop-blur-md"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-4xl flex-col items-center"
            >
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close portrait view"
                className="absolute -top-12 right-0 rounded-full border border-[#F8F3EA]/25 bg-[#0B1215]/80 p-2 text-[#F8F3EA] hover:border-[#EAB949] hover:text-[#EAB949]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="relative h-[68vh] w-full overflow-hidden rounded-xl border border-[#EAB949]/30 bg-[#0B1215]">
                <Image
                  src={photos[lightboxIndex].src}
                  alt={photos[lightboxIndex].alt}
                  fill
                  sizes="90vw"
                  className="object-contain"
                />
              </div>

              <div className="mt-4 flex w-full items-center justify-between gap-4 px-2">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex(
                      (lightboxIndex - 1 + photos.length) % photos.length
                    )
                  }
                  aria-label="Previous portrait"
                  className="rounded-full border border-[#F8F3EA]/20 p-2.5 text-[#F8F3EA] hover:border-[#EAB949] hover:text-[#EAB949]"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <p className="text-center font-serif italic text-base sm:text-xl text-[#F8F3EA]">
                  {photos[lightboxIndex].caption}
                </p>
                <button
                  type="button"
                  onClick={() =>
                    setLightboxIndex((lightboxIndex + 1) % photos.length)
                  }
                  aria-label="Next portrait"
                  className="rounded-full border border-[#F8F3EA]/20 p-2.5 text-[#F8F3EA] hover:border-[#EAB949] hover:text-[#EAB949]"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
