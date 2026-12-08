"use client";

import { useState } from "react";
import { RotateCw } from "lucide-react";

interface PahadiTerm {
  id: string;
  word: string;
  devanagari: string;
  phonetic: string;
  category: string;
  meaning: string;
}

const PAHADI_TERMS: PahadiTerm[] = [
  {
    id: "pailag",
    word: "Pailag",
    devanagari: "पैलाग",
    phonetic: "Pai-laag",
    category: "Greeting",
    meaning:
      "The warm Kumaoni greeting of touching an elder's feet or bowing in deep respect, answered with 'Jeete raho' — may you live long and flourish.",
  },
  {
    id: "swal-pathai",
    word: "Swal Pathai",
    devanagari: "स्वाल पथाई",
    phonetic: "Swaal Pa-thai",
    category: "Ceremony",
    meaning:
      "Our opening ritual on 25 January where sweet puffed wheat breads (swals) are prepared amidst folk songs and sent as sacred tokens of welcome.",
  },
  {
    id: "aipan",
    word: "Aipan",
    devanagari: "ऐपण",
    phonetic: "Ai-pan",
    category: "Sacred Art",
    meaning:
      "Hand-painted rice-paste (biswar) geometric mandalas drawn over deep red ochre (geru) courtyards and thresholds to invoke auspicious energy.",
  },
  {
    id: "pichora",
    word: "Rangwali Pichora",
    devanagari: "रंगवाली पिछौड़ा",
    phonetic: "Rang-waa-li Pi-cho-ra",
    category: "Heritage Attire",
    meaning:
      "A saffron-turmeric cloth hand-dotted in crimson bindis, sun, moon, and conch motifs — worn by Kumaoni brides and married women for luck and prosperity.",
  },
  {
    id: "mukut",
    word: "Kumaoni Mukut",
    devanagari: "मुकुट",
    phonetic: "Mu-kut",
    category: "Bridal & Groom",
    meaning:
      "The ceremonial golden crown adorned with Lord Ganesh or Radha-Krishna motifs worn by both groom and bride during the sacred wedding vows.",
  },
  {
    id: "nath",
    word: "Pahadi Nath",
    devanagari: "पहाड़ी नथ",
    phonetic: "Paa-haa-di Nath",
    category: "Heirloom",
    meaning:
      "A signature handcrafted gold nose ring from Tehri & Kumaon, delicately beaded with pearls and passed down as a cherished mountain heirloom.",
  },
  {
    id: "chholiya",
    word: "Chholiya",
    devanagari: "छोलिया",
    phonetic: "Chho-li-ya",
    category: "Procession",
    meaning:
      "Centuries-old Kumaoni sword dance performed in swirling white robes at the head of the Baraat to ward off negativity and herald joy.",
  },
  {
    id: "dhol-damau",
    word: "Dhol-Damau",
    devanagari: "ढोल-दमाऊ",
    phonetic: "Dhol Da-maa-u",
    category: "Percussion",
    meaning:
      "The sacred twin drums of Uttarakhand whose thunderous beats signal every joyous rite of passage across valleys and mountain ridges.",
  },
];

export function PahadiDictionary() {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  function toggleCard(id: string) {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <section
      id="pahadi-dictionary"
      className="relative overflow-hidden bg-[#F8F3EA] px-4 py-24 sm:px-8 sm:py-28 text-[#1A1614]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-center text-center">
          <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#9A2A1D]">
            Chapter 06 · Cultural Keepsake
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#1A1614]">
            The Pahadi Dictionary
          </h2>
          <p className="mt-4 max-w-xl text-sm sm:text-base text-[#52453E]">
            New to Kumaoni traditions? Tap any card to flip and discover the
            rituals, textiles, and blessings woven into our celebration.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PAHADI_TERMS.map((term) => {
            const isFlipped = Boolean(flippedIds[term.id]);
            return (
              <button
                key={term.id}
                type="button"
                onClick={() => toggleCard(term.id)}
                aria-pressed={isFlipped}
                className="group relative h-56 w-full text-left [perspective:1000px] focus:outline-none"
              >
                <div
                  className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
                    isFlipped ? "[transform:rotateY(180deg)]" : ""
                  }`}
                >
                  {/* Front of card */}
                  <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#9A2A1D]/25 bg-[#EFE5D3] p-6 shadow-sm [backface-visibility:hidden] group-hover:border-[#9A2A1D]/55">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9A2A1D]">
                        {term.category}
                      </span>
                      <RotateCw className="h-3.5 w-3.5 text-[#9A2A1D]/70 transition-transform group-hover:rotate-90" />
                    </div>

                    <div>
                      <p className="font-[family-name:var(--font-devanagari)] text-base text-[#9A2A1D]">
                        {term.devanagari}
                      </p>
                      <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-[#1A1614]">
                        {term.word}
                      </h3>
                      <p className="mt-1 text-xs italic text-[#6B5A50]">
                        /{term.phonetic}/
                      </p>
                    </div>

                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#6B5A50]">
                      Tap to reveal →
                    </span>
                  </div>

                  {/* Back of card */}
                  <div className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#D99B26]/55 bg-[#781217] p-6 text-[#F8F3EA] shadow-md [backface-visibility:hidden] [transform:rotateY(180deg)]">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#EAB949]">
                        {term.word}
                      </span>
                      <RotateCw className="h-3.5 w-3.5 text-[#EAB949]/80" />
                    </div>

                    <p className="text-xs sm:text-[13px] leading-relaxed text-[#F8F3EA]/95">
                      {term.meaning}
                    </p>

                    <span className="text-[10px] uppercase tracking-[0.22em] text-[#EAB949]/85">
                      Tap to flip back
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
