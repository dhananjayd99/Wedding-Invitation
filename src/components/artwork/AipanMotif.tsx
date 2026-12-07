"use client";

import { motion } from "framer-motion";

interface AipanMotifProps {
  variant?: "mandala" | "border";
  tone?: "light" | "geru";
  className?: string;
}

/**
 * Animated Kumaoni Aipan geometric artwork (rice-paste biswar strokes).
 * Draws smoothly as it enters the viewport.
 */
export function AipanMotif({
  variant = "mandala",
  tone = "geru",
  className = "",
}: AipanMotifProps) {
  const strokeColor = tone === "light" ? "#F8F3EA" : "#9A2A1D";
  const accentColor = tone === "light" ? "#EAB949" : "#D99B26";

  if (variant === "border") {
    return (
      <svg
        viewBox="0 0 800 44"
        fill="none"
        aria-hidden="true"
        className={`w-full max-w-3xl ${className}`}
      >
        <motion.path
          d="M12 22 L788 22"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeOpacity="0.45"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        {[100, 200, 300, 400, 500, 600, 700].map((cx, i) => (
          <g key={cx}>
            <motion.path
              d={`M${cx - 12} 22 L${cx} 10 L${cx + 12} 22 L${cx} 34 Z`}
              stroke={i === 3 ? accentColor : strokeColor}
              strokeWidth="1.4"
              strokeOpacity={i === 3 ? "0.95" : "0.65"}
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.08 }}
            />
            <circle
              cx={cx}
              cy={22}
              r={i === 3 ? 3 : 2}
              fill={i === 3 ? accentColor : strokeColor}
              opacity="0.85"
            />
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 260 260"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <motion.rect
        x="40"
        y="40"
        width="180"
        height="180"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeOpacity="0.6"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.3, ease: "easeInOut" }}
      />
      <motion.rect
        x="40"
        y="40"
        width="180"
        height="180"
        transform="rotate(45 130 130)"
        stroke={accentColor}
        strokeWidth="1.4"
        strokeOpacity="0.8"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.4, delay: 0.15, ease: "easeInOut" }}
      />
      <motion.circle
        cx="130"
        cy="130"
        r="68"
        stroke={strokeColor}
        strokeWidth="1.2"
        strokeDasharray="4 6"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 0.7 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.2, delay: 0.25 }}
      />
      {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, idx) => (
        <motion.path
          key={deg}
          d="M130 130 C118 106, 118 82, 130 68 C142 82, 142 106, 130 130 Z"
          transform={`rotate(${deg} 130 130)`}
          stroke={strokeColor}
          strokeWidth="1.3"
          strokeOpacity="0.78"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.9, delay: 0.25 + idx * 0.05 }}
        />
      ))}
      <motion.polygon
        points="130,86 168,152 92,152"
        stroke={accentColor}
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.0, delay: 0.5 }}
      />
      <motion.polygon
        points="130,174 168,108 92,108"
        stroke={accentColor}
        strokeWidth="1.5"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 1.0, delay: 0.6 }}
      />
      <circle cx="130" cy="130" r="5" fill={strokeColor} />
      {[
        [24, 24],
        [236, 24],
        [24, 236],
        [236, 236],
      ].map(([cx, cy], idx) => (
        <circle
          key={idx}
          cx={cx}
          cy={cy}
          r="3.2"
          fill={accentColor}
          opacity="0.85"
        />
      ))}
    </svg>
  );
}

/**
 * Full-bleed decorative Kumaoni Aipan backdrop inspired directly by authentic
 * Geru crimson-terracotta surfaces hand-painted with rice-paste Biswar white
 * Shatkona mandalas, diagonal haldi-dotted lattice, Shankh shells, and Bel waves.
 */
export function AipanDecoratedBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#781217]"
    >
      {/* Rich earthy Geru red-maroon depth gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_80%_at_50%_45%,rgba(148,26,31,0.92)_0%,rgba(116,17,22,0.96)_62%,rgba(78,9,13,1)_100%)]" />

      {/* Diagonal Biswar white + Haldi gold dotted Aipan lattice (Ref 1) */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.26]">
        <defs>
          <pattern
            id="aipan-lattice"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            {/* Diagonal criss-cross biswar lines */}
            <path
              d="M0 36 L36 0 L72 36 L36 72 Z"
              fill="none"
              stroke="#F8F3EA"
              strokeWidth="1.15"
            />
            <path
              d="M0 0 L72 72 M72 0 L0 72"
              fill="none"
              stroke="#F8F3EA"
              strokeWidth="0.65"
              strokeDasharray="2 4"
            />
            {/* Inner scalloped flower dots */}
            <circle cx="36" cy="36" r="4.2" fill="none" stroke="#F8F3EA" strokeWidth="1" />
            <circle cx="36" cy="36" r="1.6" fill="#EAB949" />
            {/* Haldi golden accent dots at intersections */}
            <circle cx="36" cy="0" r="2.2" fill="#EAB949" />
            <circle cx="36" cy="72" r="2.2" fill="#EAB949" />
            <circle cx="0" cy="36" r="2.2" fill="#EAB949" />
            <circle cx="72" cy="36" r="2.2" fill="#EAB949" />
            {/* Biswar white boond dots */}
            <circle cx="18" cy="18" r="1.5" fill="#F8F3EA" />
            <circle cx="54" cy="18" r="1.5" fill="#F8F3EA" />
            <circle cx="18" cy="54" r="1.5" fill="#F8F3EA" />
            <circle cx="54" cy="54" r="1.5" fill="#F8F3EA" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#aipan-lattice)" />
      </svg>

      {/* Large Authentic Shatkona & Lotus Aipan Chowki Mandala (Ref 3) — Left & Right */}
      {[
        "absolute -left-36 top-20 h-[26rem] w-[26rem] sm:h-[32rem] sm:w-[32rem] opacity-[0.28]",
        "absolute -right-36 bottom-16 h-[26rem] w-[26rem] sm:h-[32rem] sm:w-[32rem] opacity-[0.28]",
      ].map((posClass, idx) => (
        <svg key={idx} viewBox="0 0 320 320" fill="none" className={posClass}>
          {/* Outer scalloped petals */}
          {Array.from({ length: 32 }).map((_, i) => (
            <polygon
              key={i}
              points="154,18 160,6 166,18"
              stroke="#F8F3EA"
              strokeWidth="1.2"
              fill="none"
              transform={`rotate(${i * 11.25} 160 160)`}
            />
          ))}
          <circle cx="160" cy="160" r="142" stroke="#F8F3EA" strokeWidth="1.5" />
          <circle
            cx="160"
            cy="160"
            r="128"
            stroke="#EAB949"
            strokeWidth="1.2"
            strokeDasharray="4 4"
          />
          {/* Undulating creeper wave ring */}
          <circle cx="160" cy="160" r="112" stroke="#F8F3EA" strokeWidth="1.4" />
          {Array.from({ length: 16 }).map((_, i) => (
            <circle
              key={i}
              cx="160"
              cy="40"
              r="5"
              stroke="#F8F3EA"
              strokeWidth="1.1"
              transform={`rotate(${i * 22.5} 160 160)`}
            />
          ))}
          {/* Concentric inner rings */}
          <circle cx="160" cy="160" r="92" stroke="#F8F3EA" strokeWidth="1.6" />
          <circle cx="160" cy="160" r="84" stroke="#F8F3EA" strokeWidth="1" />
          {/* Sacred Shatkona (interlocking triangles) */}
          <polygon
            points="160,78 231,201 89,201"
            stroke="#F8F3EA"
            strokeWidth="2"
          />
          <polygon
            points="160,242 231,119 89,119"
            stroke="#F8F3EA"
            strokeWidth="2"
          />
          {/* Inner 8-petal lotus & central bindu */}
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d="M160 160 C152 142, 152 128, 160 120 C168 128, 168 142, 160 160 Z"
              stroke="#F8F3EA"
              strokeWidth="1.3"
              transform={`rotate(${i * 45} 160 160)`}
            />
          ))}
          <circle cx="160" cy="160" r="7" fill="#EAB949" />
          <circle cx="160" cy="160" r="3" fill="#F8F3EA" />
        </svg>
      ))}

      {/* Top & Bottom Authentic Bel (Wave) + Shankh (Conch) Biswar Frieze Borders (Ref 2) */}
      <div className="absolute inset-x-0 top-0 h-8 bg-[#680D12] border-b-2 border-[#F8F3EA]/70 shadow-md overflow-hidden">
        <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0 16 Q15 4 30 16 T60 16 T90 16 T120 16 T150 16 T180 16 T210 16 T240 16 T270 16 T300 16 T330 16 T360 16 T390 16 T420 16 T450 16 T480 16 T510 16 T540 16 T570 16 T600 16 T630 16 T660 16 T690 16 T720 16 T750 16 T780 16 T810 16 T840 16 T870 16 T900 16 T930 16 T960 16 T990 16 T1020 16 T1050 16 T1080 16 T1110 16 T1140 16 T1170 16 T1200 16"
            fill="none"
            stroke="#F8F3EA"
            strokeWidth="1.8"
            opacity="0.85"
          />
          {Array.from({ length: 40 }).map((_, i) => (
            <g key={i}>
              <circle cx={i * 30 + 15} cy="16" r="2.2" fill="#EAB949" />
              <circle cx={i * 30} cy="25" r="1.4" fill="#F8F3EA" opacity="0.75" />
            </g>
          ))}
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-8 bg-[#680D12] border-t-2 border-[#F8F3EA]/70 shadow-md overflow-hidden">
        <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="h-full w-full">
          <path
            d="M0 16 Q15 4 30 16 T60 16 T90 16 T120 16 T150 16 T180 16 T210 16 T240 16 T270 16 T300 16 T330 16 T360 16 T390 16 T420 16 T450 16 T480 16 T510 16 T540 16 T570 16 T600 16 T630 16 T660 16 T690 16 T720 16 T750 16 T780 16 T810 16 T840 16 T870 16 T900 16 T930 16 T960 16 T990 16 T1020 16 T1050 16 T1080 16 T1110 16 T1140 16 T1170 16 T1200 16"
            fill="none"
            stroke="#F8F3EA"
            strokeWidth="1.8"
            opacity="0.85"
          />
          {Array.from({ length: 40 }).map((_, i) => (
            <g key={i}>
              <circle cx={i * 30 + 15} cy="16" r="2.2" fill="#EAB949" />
              <circle cx={i * 30} cy="7" r="1.4" fill="#F8F3EA" opacity="0.75" />
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}

/**
 * Full-bleed decorative Kumaoni Rangwali Pichora backdrop inspired by authentic
 * saffron-turmeric cloth densely patterned with crimson bandhani dots,
 * chevron leheriya weave, and golden gota-kinari borders.
 */
export function PichoraDecoratedBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden bg-[#EE8419]"
    >
      {/* Warm saffron-turmeric fabric gradient with soft depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_85%_at_50%_45%,rgba(247,164,45,0.92)_0%,rgba(229,112,20,0.94)_62%,rgba(166,24,22,0.96)_100%)]" />

      {/* Authentic dense staggered crimson bandhani dots + floral rosettes */}
      <svg className="absolute inset-0 h-full w-full opacity-[0.78]">
        <defs>
          <pattern
            id="pichora-tapestry"
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            {/* Dense staggered crimson polka-dot grid */}
            <circle cx="8" cy="8" r="4.6" fill="#9E1114" />
            <circle cx="24" cy="8" r="4.6" fill="#9E1114" />
            <circle cx="40" cy="8" r="4.6" fill="#9E1114" />

            <circle cx="16" cy="20" r="4.6" fill="#A81417" />
            <circle cx="32" cy="20" r="4.6" fill="#A81417" />
            <circle cx="0" cy="20" r="4.6" fill="#A81417" />
            <circle cx="48" cy="20" r="4.6" fill="#A81417" />

            <circle cx="8" cy="32" r="4.6" fill="#9E1114" />
            <circle cx="24" cy="32" r="4.6" fill="#9E1114" />
            <circle cx="40" cy="32" r="4.6" fill="#9E1114" />

            <circle cx="16" cy="44" r="4.6" fill="#A81417" />
            <circle cx="32" cy="44" r="4.6" fill="#A81417" />
            <circle cx="0" cy="44" r="4.6" fill="#A81417" />
            <circle cx="48" cy="44" r="4.6" fill="#A81417" />

            {/* Subtle warm inner saffron pinpoints inside select dots like hand-dyed bandhani */}
            <circle cx="24" cy="8" r="1.1" fill="#F6B23E" opacity="0.7" />
            <circle cx="16" cy="44" r="1.1" fill="#F6B23E" opacity="0.7" />
          </pattern>

          {/* Chevron Leheriya border wave pattern matching the Pichora pallu */}
          <pattern
            id="pichora-leheriya"
            width="40"
            height="56"
            patternUnits="userSpaceOnUse"
          >
            <rect width="40" height="56" fill="#F08B1A" />
            <path
              d="M0 10 L20 26 L40 10 L40 19 L20 35 L0 19 Z"
              fill="#9E1114"
            />
            <path
              d="M0 28 L20 44 L40 28 L40 37 L20 53 L0 37 Z"
              fill="#860C10"
            />
          </pattern>
        </defs>

        <rect width="100%" height="100%" fill="url(#pichora-tapestry)" />

        {/* Lower Leheriya chevron band */}
        <rect
          x="0"
          y="86%"
          width="100%"
          height="56"
          fill="url(#pichora-leheriya)"
          opacity="0.88"
        />
      </svg>

      {/* Soft translucent warm glow behind the central storytelling column so typography reads cleanly */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_78%_76%_at_50%_50%,rgba(251,243,227,0.42)_0%,rgba(240,148,40,0.14)_68%,rgba(122,12,15,0.34)_100%)]" />

      {/* Top & bottom Crimson + Golden Gota-Kinari embroidered borders */}
      <div className="absolute inset-x-0 top-0 h-8 bg-[#8D0E12] border-y-2 border-[#F4C452] shadow-md flex items-center overflow-hidden">
        <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="h-full w-full">
          {Array.from({ length: 48 }).map((_, i) => {
            const x = i * 25 + 12.5;
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy="16"
                  r="6"
                  fill="none"
                  stroke="#F4C452"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                />
                <circle cx={x} cy="16" r="2.2" fill="#FFF3C4" />
              </g>
            );
          })}
        </svg>
      </div>

      <div className="absolute inset-x-0 bottom-0 h-8 bg-[#8D0E12] border-y-2 border-[#F4C452] shadow-md flex items-center overflow-hidden">
        <svg viewBox="0 0 1200 32" preserveAspectRatio="none" className="h-full w-full">
          {Array.from({ length: 48 }).map((_, i) => {
            const x = i * 25 + 12.5;
            return (
              <g key={i}>
                <circle
                  cx={x}
                  cy="16"
                  r="6"
                  fill="none"
                  stroke="#F4C452"
                  strokeWidth="1.2"
                  strokeDasharray="2 2"
                />
                <circle cx={x} cy="16" r="2.2" fill="#FFF3C4" />
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
