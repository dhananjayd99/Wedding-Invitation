"use client";

import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";

const NAV_LINKS = [
  { href: "#hero", label: "Begin" },
  { href: "#chapter-01", label: "Story" },
  { href: "#chapter-02", label: "Families" },
  { href: "#kumaoni-village", label: "Village" },
  { href: "#celebrations", label: "Patra" },
  { href: "#gallery", label: "Portraits" },
  { href: "#pahadi-dictionary", label: "Glossary" },
  { href: "#golu-shrine", label: "Shrine" },
  { href: "#invitation", label: "Invite" },
  { href: "#the-mountains-wait", label: "Countdown" },
];

export function HeaderNav() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`no-print fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#091318]/88 backdrop-blur-md border-b border-[#EAB949]/15 py-3 shadow-lg"
          : "bg-gradient-to-b from-[#091318]/75 to-transparent py-5"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
        <a
          href="#hero"
          className="shrink-0 whitespace-nowrap text-[#F8F3EA]"
        >
          <span className="font-serif text-base sm:text-lg xl:text-xl tracking-[0.16em] uppercase whitespace-nowrap">
            {WEDDING_CONFIG.brandTitle}
          </span>
        </a>

        {/* Desktop links — strictly single-line */}
        <nav
          aria-label="Primary wedding chapters"
          className="hidden lg:flex items-center gap-4 xl:gap-6 flex-nowrap"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap text-[10px] xl:text-[11px] font-medium uppercase tracking-[0.18em] xl:tracking-[0.22em] text-[#E9ECEB]/80 transition-colors hover:text-[#EAB949]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          className="lg:hidden inline-flex items-center justify-center rounded-full border border-[#EAB949]/30 bg-[#091318]/60 p-2 text-[#F8F3EA] backdrop-blur-md shrink-0"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#EAB949]/15 bg-[#091318]/96 px-6 py-6 backdrop-blur-xl">
          <nav
            aria-label="Mobile wedding chapters"
            className="grid grid-cols-2 gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg border border-[#F8F3EA]/10 px-3.5 py-2.5 text-xs uppercase tracking-[0.2em] text-[#F8F3EA]/90 hover:border-[#EAB949]/40 hover:text-[#EAB949]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
