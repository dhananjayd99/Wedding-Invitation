import { ArrowUp } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";

export function SiteFooter() {
  return (
    <footer className="no-print bg-[#081216] px-4 pb-12 pt-4 sm:px-8 text-xs text-[#E9ECEB]/65">
      <div className="mx-auto max-w-5xl space-y-6 border-t border-[#F8F3EA]/10 pt-8">
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#EAB949]/25 bg-[#0E1B22]/70 px-6 py-5 text-center backdrop-blur-sm">
          <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#EAB949]">
            A Brother&apos;s Gift
          </p>
          <p className="mt-2 font-serif italic text-base sm:text-lg leading-relaxed text-[#F8F3EA]">
            “Crafted from the hills of our childhood, late-night tea, and
            endless brotherly pride — designed &amp; built by{" "}
            <span className="not-italic font-semibold text-[#EAB949]">
              Dhananjay Joshi
            </span>
            , brother of the groom, for Aayush &amp; Pooja.”
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            EK PAHADI KAHANI · {WEDDING_CONFIG.couple.groom.fullName} &amp;{" "}
            {WEDDING_CONFIG.couple.bride.fullName} · Kathgodam 2027
          </p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 uppercase tracking-[0.2em] text-[#EAB949] hover:text-[#F8F3EA]"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
