"use client";

import { Sparkles } from "lucide-react";
import { padUnit } from "@/lib/countdown";
import { useWeddingCountdown } from "./CountdownProvider";
import { AnimatedValue } from "./AnimatedValue";

const UNIT_ITEMS = [
  { key: "days" as const, label: "Days" },
  { key: "hours" as const, label: "Hours" },
  { key: "minutes" as const, label: "Minutes" },
  { key: "seconds" as const, label: "Seconds" },
];

export function CompactHeroCountdown() {
  const { mounted, countdown } = useWeddingCountdown();

  if (!mounted) {
    return (
      <div
        aria-label="Wedding countdown loading"
        className="mx-auto inline-flex items-center gap-4 sm:gap-6 rounded-full border border-[#EAB949]/25 bg-[#0B1215]/45 px-5 py-2.5 sm:px-7 sm:py-3 backdrop-blur-md"
      >
        {UNIT_ITEMS.map((item, idx) => (
          <div key={item.key} className="flex items-center gap-4 sm:gap-6">
            <div className="flex flex-col items-center min-w-[2.4rem]">
              <span className="font-serif text-lg sm:text-xl tracking-wider text-[#F8F3EA]/70 tabular-nums">
                --
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#EAB949]/75">
                {item.label}
              </span>
            </div>
            {idx < UNIT_ITEMS.length - 1 && (
              <span
                aria-hidden="true"
                className="h-5 w-px bg-gradient-to-b from-transparent via-[#EAB949]/35 to-transparent"
              />
            )}
          </div>
        ))}
      </div>
    );
  }

  if (countdown.phase !== "counting") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="mx-auto inline-flex items-center gap-2.5 rounded-full border border-[#EAB949]/40 bg-[#0B1215]/55 px-6 py-3 backdrop-blur-md shadow-[0_8px_32px_rgba(0,0,0,0.28)]"
      >
        <Sparkles className="h-4 w-4 text-[#EAB949] shrink-0" />
        <span className="text-xs sm:text-sm font-medium uppercase tracking-[0.22em] text-[#F8F3EA]">
          {countdown.message}
        </span>
      </div>
    );
  }

  return (
    <div
      role="timer"
      aria-label="Countdown to Swal Pathai, 25 January 2027 at 11:00 AM IST"
      className="mx-auto inline-flex items-center gap-3.5 sm:gap-6 rounded-full border border-[#EAB949]/25 bg-[#0B1215]/40 px-5 py-2.5 sm:px-7 sm:py-3 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.25)] transition-colors"
    >
      {UNIT_ITEMS.map((item, idx) => {
        const formatted = padUnit(countdown.units[item.key]);
        return (
          <div key={item.key} className="flex items-center gap-3.5 sm:gap-6">
            <div className="flex flex-col items-center min-w-[2.2rem] sm:min-w-[2.7rem]">
              <AnimatedValue
                value={formatted}
                className="font-serif text-xl sm:text-2xl font-medium tracking-wider text-[#F8F3EA]"
              />
              <span className="mt-0.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-[#EAB949]/85">
                {item.label}
              </span>
            </div>
            {idx < UNIT_ITEMS.length - 1 && (
              <span
                aria-hidden="true"
                className="h-5 w-px bg-gradient-to-b from-transparent via-[#EAB949]/35 to-transparent"
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
