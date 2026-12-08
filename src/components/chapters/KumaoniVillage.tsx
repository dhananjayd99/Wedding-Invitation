"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "framer-motion";
import { Compass, MapPin, Mountain, Sparkles, Train } from "lucide-react";

interface VillageLandmark {
  id: string;
  title: string;
  kumaoniTag: string;
  subtitle: string;
  description: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

const LANDMARKS: VillageLandmark[] = [
  {
    id: "joshi-bhawan",
    title: "Joshi Bhawan",
    kumaoniTag: "खोली और स्वाल पथाई",
    subtitle: "Opposite Gurudwara, Nainital Road",
    description:
      "Where the wedding week awakens on 25 January at 11:00 AM with Swal Pathai, freshly hand-painted Aipan thresholds, and warm family welcomes.",
    detail: "Swal Pathai Venue • Kathgodam",
    xPercent: 22,
    yPercent: 56,
  },
  {
    id: "madubhan",
    title: "Madubhan Courtyard",
    kumaoniTag: "हल्दी और मेहंदी",
    subtitle: "Madubhan Banquet Hall, Kathgodam",
    description:
      "Sun-dappled winter lawns hosting golden Haldi in the morning and pine-scented Mehandi songs at dusk on 26 January.",
    detail: "Haldi & Mehandi • 26 January",
    xPercent: 42,
    yPercent: 48,
  },
  {
    id: "tirupati",
    title: "Tirupati Pavilion",
    kumaoniTag: "छोलिया और बरात",
    subtitle: "Tirupati Banquet Hall, Kathgodam",
    description:
      "Echoing with Dhol-Damau percussion and spinning Chholiya sword dancers as Aayush’s Baraat arrives on the evening of 27 January.",
    detail: "Baraat & Wedding • 27 January",
    xPercent: 61,
    yPercent: 54,
  },
  {
    id: "vatika",
    title: "Vatika Gardens",
    kumaoniTag: "संगीत और आशीर्वाद",
    subtitle: "Vatika Banquet Hall, Kathgodam",
    description:
      "Our grand celebration grounds for Sangeet folk rhythms (28 Jan) and the candlelit Reception finale (29 Jan, 6:00 PM).",
    detail: "Sangeet & Reception • 28–29 Jan",
    xPercent: 79,
    yPercent: 46,
  },
  {
    id: "gateway",
    title: "Kathgodam Foothills",
    kumaoniTag: "काठगोदाम प्रवेश द्वार",
    subtitle: "Gateway to Nainital & Kumaon",
    description:
      "Set along the Gola river valley where the plains rise into oak and deodar forests. Expect crisp late-January days (16°C) and starry mountain nights (6°C).",
    detail: "Kathgodam Rly Stn (10–15 min) • Pantnagar Airport (35 km)",
    xPercent: 50,
    yPercent: 76,
  },
];

export function KumaoniVillage() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(LANDMARKS[0].id);
  const activeLandmark =
    LANDMARKS.find((item) => item.id === activeId) ?? LANDMARKS[0];

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgParallaxY = useTransform(scrollYProgress, [0, 1], ["-5%", "5%"]);

  return (
    <section
      ref={sectionRef}
      id="kumaoni-village"
      className="relative isolate overflow-hidden bg-[#0E1B16] px-4 py-24 sm:px-8 sm:py-32 text-[#F8F3EA]"
    >
      {/* Creative Atmospheric Kumaoni Village & Topographic Background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {/* Softly blended authentic Kumaon stone-and-pine village photography */}
        <motion.div
          style={prefersReducedMotion ? undefined : { y: bgParallaxY }}
          className="absolute inset-[-6%] opacity-30"
        >
          <Image
            src="/scenery/uttarakhand-stone-home.jpg"
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-center sepia-[0.25] saturate-[0.85] brightness-[0.65] contrast-[1.12]"
          />
        </motion.div>

        {/* Deep deodar cedar & evening mist color grading */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0E1B16]/92 via-[#11221B]/78 to-[#0B1511]/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_55%_at_50%_42%,rgba(234,185,73,0.12),rgba(19,34,28,0.45)_55%,transparent_85%)]" />

        {/* Cartographic Himalayan Elevation Contour Lines */}
        <svg
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-[0.16]"
          fill="none"
        >
          {[0, 1, 2, 3, 4, 5, 6].map((ring) => {
            const offset = ring * 38;
            return (
              <path
                key={ring}
                d={`M-80 ${220 + offset} C220 ${120 + offset * 0.7}, 420 ${
                  300 - offset * 0.4
                }, 740 ${190 + offset * 0.8} C1060 ${80 + offset}, 1260 ${
                  280 - offset * 0.5
                }, 1520 ${170 + offset}`}
                stroke={ring % 2 === 0 ? "#EAB949" : "#8EA894"}
                strokeWidth={ring === 2 ? "1.4" : "0.9"}
                strokeDasharray={ring % 3 === 0 ? "6 8" : undefined}
              />
            );
          })}
          {/* Lower valley contour ripples */}
          {[0, 1, 2, 3, 4].map((ring) => {
            const offset = ring * 34;
            return (
              <path
                key={`low-${ring}`}
                d={`M-80 ${640 + offset} C260 ${560 + offset * 0.6}, 580 ${
                  720 - offset * 0.4
                }, 900 ${610 + offset * 0.7} C1180 ${520 + offset}, 1340 ${
                  670 - offset * 0.3
                }, 1520 ${590 + offset}`}
                stroke="#8EA894"
                strokeWidth="0.9"
                strokeDasharray="4 7"
              />
            );
          })}
        </svg>

        {/* Soft warm village hearth / lantern glows */}
        <div className="absolute left-[14%] top-[28%] h-48 w-48 rounded-full bg-[#EAB949]/10 blur-3xl" />
        <div className="absolute right-[12%] bottom-[22%] h-56 w-56 rounded-full bg-[#D99B26]/10 blur-3xl" />

        {/* Subtle carved Kumaoni wooden Kholi frieze along top & bottom */}
        <div className="absolute inset-x-0 top-0 h-2 bg-gradient-to-r from-transparent via-[#EAB949]/35 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-2 bg-gradient-to-r from-transparent via-[#EAB949]/35 to-transparent" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#EAB949]">
            Explore Kathgodam · Destination Guide
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F8F3EA]">
            The Kumaoni Village
          </h2>
          <p className="mt-4 max-w-2xl text-sm sm:text-base text-[#E9ECEB]/80">
            Explore our illustrated Kathgodam hillside. Tap any landmark pin to
            discover where each ritual unfolds and how to prepare for January in
            the foothills.
          </p>
        </div>

        {/* Interactive Panorama + Story Drawer */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 items-stretch">
          {/* Illustrated Kumaoni Hillside SVG */}
          <div className="lg:col-span-7 relative min-h-[360px] sm:min-h-[450px] overflow-hidden rounded-2xl border border-[#EAB949]/30 bg-[#091318] shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
            <svg
              viewBox="0 0 900 520"
              preserveAspectRatio="xMidYMid slice"
              className="absolute inset-0 h-full w-full"
              aria-label="Illustrated Kumaoni village map of Kathgodam venues"
            >
              <defs>
                <linearGradient id="villageSky" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#12262E" />
                  <stop offset="55%" stopColor="#26403B" />
                  <stop offset="100%" stopColor="#101E19" />
                </linearGradient>
              </defs>
              <rect width="900" height="520" fill="url(#villageSky)" />

              {/* Distant Himalayan peaks */}
              <path
                d="M0 245 L110 140 L215 190 L330 92 L455 178 L585 88 L715 175 L825 112 L900 165 L900 320 L0 320 Z"
                fill="#E9ECEB"
                fillOpacity="0.14"
              />
              {/* Terraced Kumaoni hillside slopes */}
              <path
                d="M0 300 Q220 220 450 280 T900 240 L900 520 L0 520 Z"
                fill="#193129"
              />
              <path
                d="M0 360 Q280 310 560 365 T900 330 L900 520 L0 520 Z"
                fill="#10221C"
              />
              {/* Winding mountain road (Nainital Road) */}
              <path
                d="M40 460 C220 410, 320 355, 480 375 C640 395, 760 330, 880 300"
                stroke="#D99B26"
                strokeWidth="3"
                strokeDasharray="8 8"
                strokeOpacity="0.55"
                fill="none"
              />
              {/* Traditional Bakhal stone-and-slate roofs */}
              {[
                { x: 175, y: 268 },
                { x: 365, y: 232 },
                { x: 540, y: 262 },
                { x: 700, y: 222 },
              ].map((h, i) => (
                <g key={i} transform={`translate(${h.x} ${h.y})`}>
                  <rect
                    x="0"
                    y="16"
                    width="44"
                    height="26"
                    rx="2"
                    fill="#F8F3EA"
                    fillOpacity="0.18"
                    stroke="#EAB949"
                    strokeOpacity="0.4"
                  />
                  <polygon
                    points="-6,18 22,0 50,18"
                    fill="#9A2A1D"
                    fillOpacity="0.85"
                  />
                  <rect
                    x="17"
                    y="26"
                    width="10"
                    height="16"
                    fill="#EAB949"
                    fillOpacity="0.6"
                  />
                </g>
              ))}
              {/* Deodar pine silhouettes */}
              {[75, 130, 290, 470, 640, 825].map((tx, idx) => (
                <g
                  key={idx}
                  transform={`translate(${tx} ${280 + (idx % 3) * 28})`}
                >
                  <polygon points="0,0 -12,26 12,26" fill="#0B1914" />
                  <polygon points="0,12 -16,42 16,42" fill="#0B1914" />
                </g>
              ))}
            </svg>

            {/* Interactive Landmark Pins */}
            {LANDMARKS.map((landmark) => {
              const isActive = landmark.id === activeId;
              return (
                <button
                  key={landmark.id}
                  type="button"
                  onClick={() => setActiveId(landmark.id)}
                  style={{
                    left: `${landmark.xPercent}%`,
                    top: `${landmark.yPercent}%`,
                  }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center focus:outline-none"
                >
                  <span
                    className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border transition-all duration-300 ${
                      isActive
                        ? "scale-110 border-[#F8F3EA] bg-[#9A2A1D] text-[#F8F3EA] shadow-[0_0_0_6px_rgba(234,185,73,0.28)]"
                        : "border-[#EAB949]/60 bg-[#091318]/85 text-[#EAB949] hover:scale-105 hover:bg-[#9A2A1D] hover:text-[#F8F3EA]"
                    }`}
                  >
                    <MapPin className="h-4 w-4" />
                  </span>
                  <span
                    className={`mt-1 whitespace-nowrap rounded-full px-2 sm:px-2.5 py-0.5 text-[9px] sm:text-[10px] font-medium tracking-wider backdrop-blur-md transition-colors ${
                      isActive
                        ? "bg-[#EAB949] text-[#091318]"
                        : "bg-[#091318]/80 text-[#F8F3EA]/90 border border-[#F8F3EA]/15"
                    }`}
                  >
                    {landmark.title}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Landmark Info Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#EAB949]/30 bg-[#0B1713]/90 p-6 sm:p-8 backdrop-blur-md shadow-[0_24px_70px_rgba(0,0,0,0.4)]">
            <div>
              {/* Quick selector pills */}
              <div className="flex flex-wrap gap-2">
                {LANDMARKS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em] transition-colors ${
                      item.id === activeId
                        ? "bg-[#EAB949] text-[#091318] font-semibold"
                        : "border border-[#F8F3EA]/15 text-[#E9ECEB]/75 hover:border-[#EAB949]/50"
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeLandmark.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.28 }}
                  className="mt-7"
                >
                  <p className="font-[family-name:var(--font-devanagari)] text-sm text-[#EAB949]">
                    {activeLandmark.kumaoniTag}
                  </p>
                  <h3 className="mt-1 font-serif text-3xl sm:text-4xl text-[#F8F3EA]">
                    {activeLandmark.title}
                  </h3>
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#E9ECEB]/65">
                    <Compass className="h-3.5 w-3.5 text-[#EAB949]" />
                    {activeLandmark.subtitle}
                  </p>

                  <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#E9ECEB]/85">
                    {activeLandmark.description}
                  </p>

                  <div className="mt-6 inline-flex items-center gap-2 rounded-lg border border-[#EAB949]/30 bg-[#EAB949]/10 px-3.5 py-2 text-xs text-[#EAB949]">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{activeLandmark.detail}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Travel & Winter Packing Note */}
            <div className="mt-8 border-t border-[#F8F3EA]/10 pt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-[#E9ECEB]/75">
              <div className="flex items-start gap-2.5">
                <Train className="h-4 w-4 text-[#EAB949] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#F8F3EA]">
                    Arriving by Rail/Air
                  </p>
                  <p className="mt-0.5">
                    Kathgodam Junction (15 min) · Pantnagar Airport (50 min)
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mountain className="h-4 w-4 text-[#EAB949] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#F8F3EA]">January Weather</p>
                  <p className="mt-0.5">
                    Crisp 6°C–16°C foothill air — bring shawls &amp; woolens.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
