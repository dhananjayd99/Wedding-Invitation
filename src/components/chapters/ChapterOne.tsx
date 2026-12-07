"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WEDDING_CONFIG } from "@/config/wedding";
import {
  AipanDecoratedBackdrop,
  AipanMotif,
} from "@/components/artwork/AipanMotif";

export function ChapterOne() {
  const leadPhoto = WEDDING_CONFIG.photos[0];

  return (
    <section
      id="chapter-01"
      className="relative isolate overflow-hidden bg-[#781217] px-4 py-28 sm:px-8 sm:py-36 text-[#F8F3EA]"
    >
      {/* Authentic Geru-and-Biswar Aipan decorated background */}
      <AipanDecoratedBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Chapter header in Biswar ivory & Haldi gold over Geru canvas */}
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#EAB949]">
            Chapter 01
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#F8F3EA] drop-shadow-[0_4px_20px_rgba(40,4,6,0.5)]">
            The Himalayan Beginning
          </h2>
          <AipanMotif variant="border" tone="light" className="mt-6" />
        </div>

        {/* Asymmetric editorial grid */}
        <div className="mt-14 grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="relative overflow-hidden rounded-2xl border-2 border-[#F8F3EA]/75 bg-[#FBF6ED] p-2.5 sm:p-3.5 text-[#1A1614] shadow-[0_28px_70px_rgba(40,4,6,0.5)]">
              <div className="relative aspect-[3/2] w-full overflow-hidden rounded-xl">
                <Image
                  src={leadPhoto.src}
                  alt={leadPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
                  priority
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-2 text-xs text-[#6B5A50]">
                <span className="font-serif italic text-sm text-[#1A1614]">
                  {leadPhoto.caption}
                </span>
                <span className="uppercase tracking-[0.2em] text-[10px] font-semibold text-[#8C161B]">
                  Kumaon Foothills
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 flex flex-col items-start rounded-2xl border-2 border-[#EAB949]/65 bg-[#FBF6ED]/96 p-6 sm:p-8 text-[#1A1614] shadow-[0_24px_60px_rgba(40,4,6,0.45)]"
          >
            <div className="mb-6 flex items-center gap-4">
              <AipanMotif
                variant="mandala"
                tone="geru"
                className="h-20 w-20 shrink-0"
              />
              <div>
                <p className="font-[family-name:var(--font-devanagari)] text-sm font-medium text-[#8C161B]">
                  ऐपण · पवित्र आरंभ
                </p>
                <p className="text-xs uppercase tracking-[0.24em] text-[#6B5A50]">
                  Hand-drawn Aipan Geometry
                </p>
              </div>
            </div>

            <p className="font-serif text-2xl sm:text-3xl leading-snug text-[#1A1614]">
              Every enduring Pahadi story begins in stillness — where morning
              mist lifts over pine ridges and two lives recognize home in one
              another.
            </p>

            <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#4E423B]">
              In Kumaoni tradition, auspicious beginnings are traced in{" "}
              <span className="font-semibold text-[#8C161B]">Aipan</span> —
              white rice-paste <em className="italic">biswar</em> over warm{" "}
              <em className="italic">geru</em> earth, invoking harmony, light,
              and lifelong devotion. What started as a quiet bond between{" "}
              <strong className="font-semibold text-[#1A1614]">Aayush</strong>{" "}
              and{" "}
              <strong className="font-semibold text-[#1A1614]">Pooja</strong>{" "}
              now blooms into five winter days of celebration at the gateway to
              Nainital.
            </p>

            <div className="mt-8 w-full rounded-xl border border-[#8C161B]/25 bg-[#EFE5D3] p-4">
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#8C161B]">
                First Sacred Gathering
              </p>
              <p className="mt-1 font-serif text-lg text-[#1A1614]">
                Swal Pathai · 25 January 2027 at 11:00 AM IST
              </p>
              <p className="text-xs text-[#5E4F47]">
                Joshi Bhawan, Opposite Gurudwara, Nainital Road, Kathgodam
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
