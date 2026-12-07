"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { CalendarPlus, ExternalLink, MapPin } from "lucide-react";
import { WEDDING_CONFIG, type WeddingEvent } from "@/config/wedding";
import { downloadIcsFile } from "@/lib/ics";

const DEVANAGARI_NUMERALS = ["०१", "०२", "०३", "०४", "०५", "०६"];

function PatraRoller({ position }: { position: "top" | "bottom" }) {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 mx-auto flex w-[104%] -ml-[2%] items-center justify-between select-none"
    >
      {/* Left brass & walnut scroll finial */}
      <div className="flex items-center">
        <div className="h-5 w-3 rounded-l-full bg-gradient-to-b from-[#F4D078] via-[#B88222] to-[#6B480C] shadow-md" />
        <div className="h-8 w-4 rounded-sm border-x border-[#F4D078]/60 bg-gradient-to-b from-[#5A341C] via-[#3A1E0E] to-[#210F06] shadow-md" />
      </div>

      {/* Turned wooden scroll cylinder */}
      <div
        className={`relative h-7 sm:h-8 flex-1 border-y border-[#EAB949]/50 bg-gradient-to-b from-[#6C3F23] via-[#3E2110] to-[#1E0D05] shadow-[0_10px_24px_rgba(18,10,6,0.45)] ${
          position === "top" ? "rounded-t-xs" : "rounded-b-xs"
        }`}
      >
        {/* Subtle wood-grain sheen */}
        <div className="absolute inset-x-0 top-1.5 h-1 bg-gradient-to-r from-transparent via-[#F4D078]/25 to-transparent" />
        {/* Brass collar rings */}
        <div className="absolute left-6 inset-y-0 w-2 bg-gradient-to-b from-[#F4D078] via-[#B88222] to-[#5E3F0B]" />
        <div className="absolute right-6 inset-y-0 w-2 bg-gradient-to-b from-[#F4D078] via-[#B88222] to-[#5E3F0B]" />
        {/* Center crimson silk ribbon tie */}
        <div className="absolute left-1/2 top-0 bottom-0 -translate-x-1/2 w-10 bg-gradient-to-b from-[#9A2A1D] via-[#7A1610] to-[#4A0B07] border-x border-[#EAB949]/45 flex items-center justify-center">
          <span className="h-2 w-2 rounded-full bg-[#EAB949]/85" />
        </div>
      </div>

      {/* Right brass & walnut scroll finial */}
      <div className="flex items-center">
        <div className="h-8 w-4 rounded-sm border-x border-[#F4D078]/60 bg-gradient-to-b from-[#5A341C] via-[#3A1E0E] to-[#210F06] shadow-md" />
        <div className="h-5 w-3 rounded-r-full bg-gradient-to-b from-[#F4D078] via-[#B88222] to-[#6B480C] shadow-md" />
      </div>
    </div>
  );
}

/**
 * Refined heritage copperplate SVG emblem tailored to each wedding ceremony.
 */
function EventHeritageEmblem({ eventId }: { eventId: string }) {
  switch (eventId) {
    case "swal-pathai":
      // Aipan Threshold Chowki & Kalash
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" aria-hidden="true">
          <rect x="16" y="16" width="48" height="48" stroke="#9A2A1D" strokeWidth="1.4" />
          <rect x="16" y="16" width="48" height="48" transform="rotate(45 40 40)" stroke="#B88222" strokeWidth="1.2" />
          <circle cx="40" cy="40" r="14" stroke="#9A2A1D" strokeWidth="1.3" />
          <circle cx="40" cy="40" r="4" fill="#9A2A1D" />
          {[0, 90, 180, 270].map((deg) => (
            <circle key={deg} cx="40" cy="11" r="2.2" fill="#B88222" transform={`rotate(${deg} 40 40)`} />
          ))}
        </svg>
      );
    case "haldi":
      // Sunburst & Turmeric Kalash
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" aria-hidden="true">
          <circle cx="40" cy="40" r="16" stroke="#C57D10" strokeWidth="1.5" />
          {Array.from({ length: 12 }).map((_, i) => (
            <line
              key={i}
              x1="40"
              y1="10"
              x2="40"
              y2="19"
              stroke="#C57D10"
              strokeWidth="1.5"
              strokeLinecap="round"
              transform={`rotate(${i * 30} 40 40)`}
            />
          ))}
          <path d="M31 44 C31 36, 49 36, 49 44 C49 52, 31 52, 31 44 Z" stroke="#9A2A1D" strokeWidth="1.3" fill="#EAB949" fillOpacity="0.25" />
          <path d="M35 35 Q40 28 45 35" stroke="#2D5A43" strokeWidth="1.4" />
        </svg>
      );
    case "mehandi":
      // Intricate Henna & Buransh Vine Mandala
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" aria-hidden="true">
          <circle cx="40" cy="40" r="24" stroke="#244B38" strokeWidth="1.2" strokeDasharray="3 3" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <path
              key={deg}
              d="M40 40 C35 28, 35 20, 40 16 C45 20, 45 28, 40 40 Z"
              stroke="#244B38"
              strokeWidth="1.2"
              fill="#244B38"
              fillOpacity="0.1"
              transform={`rotate(${deg} 40 40)`}
            />
          ))}
          <circle cx="40" cy="40" r="5" fill="#9A2A1D" />
        </svg>
      );
    case "baraat":
      // Chholiya Sword-and-Shield & Dhol-Damau Crest
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" aria-hidden="true">
          {/* Crossed Chholiya ceremonial swords */}
          <path d="M18 62 L58 18 M54 17 L61 24" stroke="#9A2A1D" strokeWidth="1.7" strokeLinecap="round" />
          <path d="M62 62 L22 18 M26 17 L19 24" stroke="#9A2A1D" strokeWidth="1.7" strokeLinecap="round" />
          {/* Central brass Dhol / shield */}
          <circle cx="40" cy="42" r="14" fill="#F6ECD7" stroke="#B88222" strokeWidth="1.8" />
          <circle cx="40" cy="42" r="7" stroke="#9A2A1D" strokeWidth="1.2" />
          <circle cx="40" cy="42" r="2.5" fill="#9A2A1D" />
        </svg>
      );
    case "sangeet":
      // Kumaoni Hudka Hourglass Drum & Musical Notes
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" aria-hidden="true">
          {/* Hudka hourglass drum */}
          <path
            d="M24 24 L56 24 L43 40 L56 56 L24 56 L37 40 Z"
            stroke="#9A2A1D"
            strokeWidth="1.5"
            fill="#EAB949"
            fillOpacity="0.18"
          />
          <line x1="22" y1="24" x2="22" y2="56" stroke="#B88222" strokeWidth="1.3" />
          <line x1="58" y1="24" x2="58" y2="56" stroke="#B88222" strokeWidth="1.3" />
          <circle cx="40" cy="14" r="2.2" fill="#9A2A1D" />
          <circle cx="40" cy="66" r="2.2" fill="#9A2A1D" />
        </svg>
      );
    default:
      // Reception: Sacred Twin-Flame Diya & Starlight Seal
      return (
        <svg viewBox="0 0 80 80" fill="none" className="h-14 w-14 sm:h-16 sm:w-16 shrink-0" aria-hidden="true">
          <circle cx="40" cy="40" r="24" stroke="#1E2B2A" strokeWidth="1.2" />
          <path
            d="M22 46 Q40 60 58 46 Q40 50 22 46 Z"
            stroke="#9A2A1D"
            strokeWidth="1.5"
            fill="#B88222"
            fillOpacity="0.3"
          />
          <path
            d="M40 20 C35 30, 35 38, 40 42 C45 38, 45 30, 40 20 Z"
            stroke="#C57D10"
            strokeWidth="1.4"
            fill="#EAB949"
            fillOpacity="0.55"
          />
        </svg>
      );
  }
}

function DholDamauIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Dhol (barrel drum) */}
      <ellipse cx="56" cy="48" rx="30" ry="20" stroke="#7A1D16" strokeWidth="1.6" fill="#EAB949" fillOpacity="0.14" />
      <ellipse cx="32" cy="48" rx="7" ry="18" stroke="#7A1D16" strokeWidth="1.4" fill="#F6ECD7" />
      <ellipse cx="80" cy="48" rx="7" ry="18" stroke="#7A1D16" strokeWidth="1.4" fill="#F6ECD7" />
      <path d="M36 33 L48 64 L60 32 L72 64" stroke="#B88222" strokeWidth="1.2" />
      {/* Damau (kettle drum) */}
      <path d="M108 42 Q134 78 160 42 Z" stroke="#7A1D16" strokeWidth="1.6" fill="#9A2A1D" fillOpacity="0.16" />
      <ellipse cx="134" cy="42" rx="26" ry="7" stroke="#7A1D16" strokeWidth="1.5" fill="#F6ECD7" />
      {/* Drumsticks */}
      <line x1="118" y1="18" x2="132" y2="38" stroke="#4A2E1A" strokeWidth="1.6" strokeLinecap="round" />
      <line x1="150" y1="18" x2="136" y2="38" stroke="#4A2E1A" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function ChholiyaIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 96"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Stylized copperplate engraving of swirling Chholiya dancer silhouette */}
      <circle cx="80" cy="20" r="6" stroke="#7A1D16" strokeWidth="1.5" />
      <path d="M74 17 Q80 10 86 17" stroke="#B88222" strokeWidth="1.5" />
      {/* Raised sword arm & swirling choga robe */}
      <path d="M56 32 L80 28 L104 34" stroke="#7A1D16" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M56 32 L38 14" stroke="#7A1D16" strokeWidth="1.7" strokeLinecap="round" />
      <circle cx="108" cy="38" r="9" stroke="#B88222" strokeWidth="1.5" fill="#EAB949" fillOpacity="0.2" />
      <path
        d="M74 28 L52 78 Q80 86 108 78 L86 28 Z"
        stroke="#7A1D16"
        strokeWidth="1.5"
        fill="#9A2A1D"
        fillOpacity="0.1"
      />
      <path d="M62 72 Q80 78 98 72" stroke="#B88222" strokeWidth="1.2" strokeDasharray="3 3" />
    </svg>
  );
}

const ROW_ACCENT: Record<
  WeddingEvent["accentColor"],
  { border: string; badge: string; divider: string }
> = {
  geru: {
    border: "border-l-[#9A2A1D]",
    badge: "bg-[#9A2A1D] text-[#F8F3EA]",
    divider: "from-[#9A2A1D]/45",
  },
  haldi: {
    border: "border-l-[#C57D10]",
    badge: "bg-[#D99B26] text-[#1A1614]",
    divider: "from-[#D99B26]/55",
  },
  mehandi: {
    border: "border-l-[#244B38]",
    badge: "bg-[#244B38] text-[#F8F3EA]",
    divider: "from-[#244B38]/45",
  },
  buransh: {
    border: "border-l-[#B01F38]",
    badge: "bg-[#B01F38] text-[#F8F3EA]",
    divider: "from-[#B01F38]/50",
  },
  saffron: {
    border: "border-l-[#B86A14]",
    badge: "bg-[#B86A14] text-[#F8F3EA]",
    divider: "from-[#B86A14]/50",
  },
  midnight: {
    border: "border-l-[#182725]",
    badge: "bg-[#182725] text-[#F8F3EA]",
    divider: "from-[#182725]/45",
  },
};

export function CelebrationsChapter() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 85%", "end 88%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  // Unroll parchment cleanly from 14% revealed at entrance to 100% revealed
  const clipBottomPercent = useTransform(
    smoothProgress,
    [0, 0.78],
    ["86%", "0%"]
  );
  const clipPathValue = useTransform(
    clipBottomPercent,
    (bottom) => `inset(0% 0% ${bottom} 0%)`
  );
  const bottomRollerTop = useTransform(
    smoothProgress,
    [0, 0.78],
    ["14%", "100%"]
  );

  return (
    <section
      ref={sectionRef}
      id="celebrations"
      className="relative overflow-hidden bg-[#181210] px-4 py-24 sm:px-8 sm:py-32 text-[#1A1614]"
    >
      {/* Warm cedar & candlelight backdrop behind the Patra */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_60%_at_50%_20%,rgba(217,155,38,0.14),rgba(122,22,22,0.12)_50%,rgba(16,12,10,0.98)_88%)]"
      />

      <div className="relative z-10 mx-auto max-w-5xl">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center text-[#F8F3EA]">
          <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#EAB949]">
            Chapter 04 · The Wedding Ledger
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F8F3EA]">
            Chholiya, Dhol-Damau &amp; Celebrations
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#E9ECEB]/80">
            Scroll gently to unroll our traditional Kumaoni wedding{" "}
            <em className="italic text-[#EAB949]">Patra</em> and discover each
            auspicious gathering in Kathgodam.
          </p>
        </div>

        {/* Unrolling Kumaoni Patra Container */}
        <div className="relative mt-14 mx-auto max-w-4xl">
          {/* Top Scroll Roller */}
          <PatraRoller position="top" />

          {/* Fixed-height scroll canvas so page never jumps while unrolling */}
          <div className="relative">
            {/* Subtle shadow track underneath the unrolling parchment */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 rounded-b-lg bg-[#0D0908]/40"
            />

            {/* Unrolling Patra Parchment Body */}
            <motion.div
              style={
                prefersReducedMotion
                  ? undefined
                  : { clipPath: clipPathValue }
              }
              className="relative bg-gradient-to-b from-[#F7EEDB] via-[#F2E4C8] to-[#EBDCB8] px-5 py-10 sm:px-12 sm:py-14 shadow-[0_24px_70px_rgba(0,0,0,0.6)] border-x-2 border-[#C79642]/55"
            >
              {/* Traditional Aipan Geru & Biswar Vertical Side Borders */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-3 sm:w-4 bg-[#8D181B] border-r border-[#EAB949]/70 opacity-90"
              >
                <div
                  className="h-full w-full opacity-75"
                  style={{
                    backgroundImage:
                      "radial-gradient(#F8F3EA 1.5px, transparent 1.5px)",
                    backgroundSize: "10px 14px",
                  }}
                />
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 right-0 w-3 sm:w-4 bg-[#8D181B] border-l border-[#EAB949]/70 opacity-90"
              >
                <div
                  className="h-full w-full opacity-75"
                  style={{
                    backgroundImage:
                      "radial-gradient(#F8F3EA 1.5px, transparent 1.5px)",
                    backgroundSize: "10px 14px",
                  }}
                />
              </div>

              {/* Inscribed Patra Header with Chholiya & Dhol-Damau Engravings */}
              <div className="relative mx-2 sm:mx-4 border-b-2 border-double border-[#8D181B]/35 pb-8 text-center">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <DholDamauIllustration className="h-14 w-28 sm:h-16 sm:w-32 opacity-85 order-2 sm:order-1" />

                  <div className="order-1 sm:order-2">
                    <p className="font-[family-name:var(--font-devanagari)] text-base sm:text-lg text-[#8D181B]">
                      ॥ श्री गणेशाय नमः · शुभ लग्न पत्रिका ॥
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#1A1614]">
                      Aayush Joshi &amp; Pooja Pathak
                    </h3>
                    <p className="mt-1 text-xs uppercase tracking-[0.26em] text-[#6B5A50]">
                      25 – 29 January 2027 · Kathgodam, Uttarakhand
                    </p>
                  </div>

                  <ChholiyaIllustration className="h-14 w-28 sm:h-16 sm:w-32 opacity-85 order-3 hidden sm:block" />
                </div>

                <div className="mt-6 flex justify-center">
                  <button
                    type="button"
                    onClick={() =>
                      downloadIcsFile(
                        "ek-pahadi-kahani-full-schedule.ics",
                        WEDDING_CONFIG.events
                      )
                    }
                    className="inline-flex items-center gap-2 rounded-full border border-[#8D181B]/40 bg-[#8D181B] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#F8F3EA] shadow-sm transition-colors hover:bg-[#6E1114]"
                  >
                    <CalendarPlus className="h-3.5 w-3.5 text-[#EAB949]" />
                    Inscribe All 6 Events to Calendar (.ics)
                  </button>
                </div>
              </div>

              {/* Inscribed Ceremonies Ledger */}
              <div className="relative mx-2 sm:mx-4 mt-8 space-y-6">
                {WEDDING_CONFIG.events.map((event, index) => {
                  const accent = ROW_ACCENT[event.accentColor];
                  const mapsQuery = encodeURIComponent(
                    `${event.venue}, ${event.address}`
                  );
                  const isBaraat = event.id === "baraat";

                  return (
                    <motion.article
                      key={event.id}
                      initial={
                        prefersReducedMotion
                          ? false
                          : { opacity: 0, y: 18 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.25 }}
                      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                      className={`relative rounded-xl border border-[#8D181B]/18 border-l-4 ${
                        accent.border
                      } ${
                        isBaraat
                          ? "bg-[#EFE0BF]/85 ring-1 ring-[#B88222]/35"
                          : "bg-[#FBF4E5]/75"
                      } p-5 sm:p-7 shadow-[0_6px_22px_rgba(68,36,16,0.06)]`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-5">
                        {/* Left emblem + numeral */}
                        <div className="flex items-start gap-4 sm:gap-5">
                          <div className="flex flex-col items-center gap-1.5">
                            <EventHeritageEmblem eventId={event.id} />
                            <span className="font-[family-name:var(--font-devanagari)] text-xs font-semibold text-[#8D181B]/80">
                              {DEVANAGARI_NUMERALS[index]}
                            </span>
                          </div>

                          <div>
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span
                                className={`rounded-full px-3 py-0.5 text-[10px] font-semibold uppercase tracking-[0.2em] ${accent.badge}`}
                              >
                                Ceremony 0{index + 1}
                              </span>
                              <span className="font-[family-name:var(--font-devanagari)] text-xs text-[#8D181B]">
                                {event.kumaoniSubtitle}
                              </span>
                            </div>

                            <h4 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1A1614]">
                              {event.name}
                            </h4>

                            <p className="mt-1.5 text-sm sm:text-base font-semibold text-[#8D181B]">
                              {event.dateLabel} · {event.timeLabel}
                            </p>

                            <p className="mt-2 flex items-start gap-1.5 text-xs sm:text-sm text-[#3F332B]">
                              <MapPin className="h-4 w-4 text-[#8D181B] shrink-0 mt-0.5" />
                              <span>
                                <strong className="font-semibold text-[#1A1614]">
                                  {event.venue}
                                </strong>
                                {" — "}
                                <span className="text-[#5E4E43]">
                                  {event.address}
                                </span>
                              </span>
                            </p>

                            <p className="mt-3 max-w-2xl font-serif text-base sm:text-lg italic leading-relaxed text-[#4A3B31]">
                              {event.culturalNote}
                            </p>
                          </div>
                        </div>

                        {/* Right ledger actions */}
                        <div className="flex sm:flex-col items-center sm:items-end justify-between sm:justify-start gap-2.5 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-[#8D181B]/12">
                          <button
                            type="button"
                            onClick={() =>
                              downloadIcsFile(
                                `${event.id}-ek-pahadi-kahani.ics`,
                                [event]
                              )
                            }
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#8D181B]/30 bg-[#F8F3EA] px-3.5 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#1A1614] hover:border-[#8D181B] hover:text-[#8D181B] transition-colors"
                          >
                            <CalendarPlus className="h-3.5 w-3.5 text-[#8D181B]" />
                            Save Date
                          </button>

                          <a
                            href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8D181B] hover:underline"
                          >
                            Map Directions
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>

              {/* Inscribed Patra Footer Seal */}
              <div className="mx-2 sm:mx-4 mt-10 border-t-2 border-double border-[#8D181B]/30 pt-6 text-center">
                <p className="font-serif italic text-base sm:text-lg text-[#5E4E43]">
                  With the blessings of elders, the Joshi &amp; Pathak families
                  await your gracious presence in Kathgodam.
                </p>
              </div>
            </motion.div>

            {/* Bottom Scroll Roller that tracks the unrolling edge */}
            <motion.div
              style={
                prefersReducedMotion
                  ? { top: "100%" }
                  : { top: bottomRollerTop }
              }
              className="pointer-events-none absolute inset-x-0 -translate-y-1/2 z-30"
            >
              <PatraRoller position="bottom" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
