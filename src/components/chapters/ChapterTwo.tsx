"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { WEDDING_CONFIG } from "@/config/wedding";
import { PichoraDecoratedBackdrop } from "@/components/artwork/AipanMotif";

export function ChapterTwo() {
  const studioPhoto = WEDDING_CONFIG.photos[1];

  return (
    <section
      id="chapter-02"
      className="relative isolate overflow-hidden bg-[#EE8419] px-4 py-28 sm:px-8 sm:py-36 text-[#1A1614]"
    >
      {/* Full-section authentic Rangwali Pichora decorated background */}
      <PichoraDecoratedBackdrop />

      <div className="relative z-10 mx-auto max-w-6xl">
        {/* Header framed cleanly over the Pichora textile */}
        <div className="mx-auto max-w-2xl rounded-3xl border-2 border-[#F4C452]/80 bg-[#FBF6ED]/94 px-6 py-7 sm:px-10 sm:py-8 text-center shadow-[0_24px_60px_rgba(92,10,12,0.28)] backdrop-blur-sm">
          <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9E1114]">
            Chapter 02
          </span>
          <h2 className="mt-2 font-serif text-4xl sm:text-5xl md:text-6xl font-normal tracking-tight text-[#1A1614]">
            Two Families, One Story
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#4A3D36]">
            Wrapped in the golden saffron and crimson dots of the{" "}
            <strong className="font-semibold text-[#9E1114]">
              Rangwali Pichora
            </strong>
            , the{" "}
            <strong className="font-semibold text-[#1A1614]">
              {WEDDING_CONFIG.couple.groom.family}
            </strong>{" "}
            and the{" "}
            <strong className="font-semibold text-[#1A1614]">
              {WEDDING_CONFIG.couple.bride.family}
            </strong>{" "}
            gather beneath the winter sun of Kathgodam.
          </p>
        </div>

        {/* Couple Cutout + Family Cards + Studio Portrait */}
        <div className="mt-14 grid items-center gap-10 lg:grid-cols-12">
          {/* Family cards */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-5 order-2 lg:order-1"
          >
            <div className="rounded-2xl border-2 border-[#F4C452]/75 bg-[#FBF6ED]/96 p-6 sm:p-7 shadow-[0_18px_45px_rgba(92,10,12,0.24)] backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9E1114]">
                  The Groom
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#9E1114]" />
              </div>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1A1614]">
                {WEDDING_CONFIG.couple.groom.fullName}
              </h3>
              <p className="mt-1.5 text-xs uppercase tracking-[0.16em] text-[#6B5A50]">
                {WEDDING_CONFIG.couple.groom.grandparentsLine}
              </p>
              <p className="mt-1 text-xs uppercase tracking-[0.16em] font-medium text-[#4E423B]">
                {WEDDING_CONFIG.couple.groom.parentsPlaceholder}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-[#4E423B]">
                Steady as the deodar cedars and spirited as the mountain wind —
                welcoming every guest with open-hearted Pahadi hospitality.
              </p>
            </div>

            <div className="rounded-2xl border-2 border-[#F4C452]/75 bg-[#FBF6ED]/96 p-6 sm:p-7 shadow-[0_18px_45px_rgba(92,10,12,0.24)] backdrop-blur-xs">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9E1114]">
                  The Bride
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#EE8419]" />
              </div>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl text-[#1A1614]">
                {WEDDING_CONFIG.couple.bride.fullName}
              </h3>
              <p className="mt-1.5 text-xs uppercase tracking-[0.16em] font-medium text-[#4E423B]">
                {WEDDING_CONFIG.couple.bride.parentsPlaceholder}
              </p>
              <p className="mt-3.5 text-sm leading-relaxed text-[#4E423B]">
                Grace, warmth, and an unwavering love for the hills — bringing
                together timeless Kumaoni values with effortless contemporary
                poise.
              </p>
            </div>

            {/* Rangwali Pichora cultural swatch */}
            <div className="flex items-center gap-4 rounded-xl border border-[#F4C452]/75 bg-[#FBF6ED]/95 p-4 shadow-[0_12px_30px_rgba(92,10,12,0.18)]">
              <div
                aria-hidden="true"
                className="pichora-pattern h-12 w-12 shrink-0 rounded-lg border-2 border-[#9E1114] shadow-inner"
              />
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E1114]">
                  Rangwali Pichora Heritage
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#5E4F47]">
                  Saffron cloth dotted in crimson bandhani with leheriya waves
                  and golden gota-kinari — Kumaon&apos;s living blessing of
                  auspiciousness.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Centerpiece: Transparent Pahadi Couple Cutout standing directly over Pichora */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.08 }}
            className="lg:col-span-3 order-1 lg:order-2 flex flex-col items-center justify-center"
          >
            <div className="relative flex flex-col items-center">
              {/* Soft warm halo behind cutout so dark outlines pop against crimson dots */}
              <div
                aria-hidden="true"
                className="absolute inset-x-4 top-6 bottom-6 rounded-full bg-[radial-gradient(circle,rgba(251,246,237,0.78)_0%,rgba(251,246,237,0.28)_55%,transparent_75%)] blur-xl"
              />
              <Image
                src="/photos/pahadi-couple-cutout.png"
                alt="Traditional Kumaoni groom Aayush and bride Pooja wearing golden Mukut and Rangwali Pichora"
                width={572}
                height={978}
                quality={100}
                className="relative z-10 h-auto w-48 sm:w-60 drop-shadow-[0_18px_28px_rgba(62,8,10,0.42)]"
              />
              <div className="relative z-10 mt-3 rounded-full border border-[#F4C452]/80 bg-[#8D0E12]/92 px-4 py-1.5 text-center shadow-md">
                <p className="font-serif italic text-xs sm:text-sm text-[#FBF6ED]">
                  Aayush &amp; Pooja · Kumaoni Mukut &amp; Pichora
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right: Editorial Studio Portrait */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.85, delay: 0.14 }}
            className="lg:col-span-4 order-3 flex justify-center"
          >
            <div className="relative w-full max-w-sm overflow-hidden rounded-2xl border-2 border-[#F4C452] bg-[#13221C] p-2.5 shadow-[0_28px_70px_rgba(62,8,10,0.42)]">
              <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl">
                <Image
                  src={studioPhoto.src}
                  alt={studioPhoto.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 32vw"
                  className="object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#091318]/85 via-[#091318]/20 to-transparent p-5">
                  <p className="font-serif italic text-base sm:text-lg text-[#F8F3EA]">
                    “{studioPhoto.caption}”
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
