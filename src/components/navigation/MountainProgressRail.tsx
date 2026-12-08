"use client";

import { useEffect, useState } from "react";
import { Mountain } from "lucide-react";

const CHAPTER_STOPS = [
  { id: "hero", label: "Dawn" },
  { id: "chapter-01", label: "Aipan" },
  { id: "chapter-02", label: "Pichora" },
  { id: "celebrations", label: "Patra" },
  { id: "gallery", label: "Portraits" },
  { id: "pahadi-dictionary", label: "Glossary" },
  { id: "golu-shrine", label: "Shrine" },
  { id: "invitation", label: "Keepsake" },
  { id: "the-mountains-wait", label: "Waiting" },
  { id: "kumaoni-village", label: "Village" },
];

export function MountainProgressRail() {
  const [activeId, setActiveId] = useState<string>("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-42% 0px -42% 0px", threshold: 0.01 }
    );

    for (const stop of CHAPTER_STOPS) {
      const el = document.getElementById(stop.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Kumaoni mountain ridge chapter tracker"
      className="no-print fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-center gap-2 rounded-full border border-[#EAB949]/25 bg-[#091318]/72 px-2 py-3 backdrop-blur-md shadow-xl"
    >
      <Mountain className="h-3.5 w-3.5 text-[#EAB949] mb-1" />
      {CHAPTER_STOPS.map((stop) => {
        const active = stop.id === activeId;
        return (
          <a
            key={stop.id}
            href={`#${stop.id}`}
            title={stop.label}
            className="group relative flex items-center justify-center p-1"
          >
            {/* Hover tooltip on left */}
            <span className="pointer-events-none absolute right-8 whitespace-nowrap rounded-full border border-[#EAB949]/35 bg-[#091318]/95 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.18em] text-[#F8F3EA] opacity-0 transition-opacity group-hover:opacity-100">
              {stop.label}
            </span>

            {/* Diamond mountain-peak indicator */}
            <span
              className={`block rotate-45 transition-all duration-300 ${
                active
                  ? "h-2.5 w-2.5 bg-[#EAB949] shadow-[0_0_8px_rgba(234,185,73,0.9)]"
                  : "h-1.5 w-1.5 bg-[#F8F3EA]/40 group-hover:bg-[#EAB949]/80"
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
