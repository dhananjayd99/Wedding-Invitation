"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import QRCode from "qrcode";
import { ArrowUp, Check, Download, Phone, QrCode, Share2 } from "lucide-react";
import { WEDDING_CONFIG } from "@/config/wedding";
import { AipanMotif } from "@/components/artwork/AipanMotif";
import { generateDigitalInvitePng } from "@/lib/generate-invite-image";

export function DigitalInvitation() {
  const [copied, setCopied] = useState(false);
  const [downloading, setDownloading] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string | null>(null);
  const portrait = WEDDING_CONFIG.photos[5];

  useEffect(() => {
    let active = true;
    const targetUrl =
      typeof window !== "undefined"
        ? window.location.origin + window.location.pathname
        : "https://ek-pahadi-kahani.vercel.app";

    QRCode.toDataURL(targetUrl, {
      width: 200,
      margin: 1,
      color: {
        dark: "#8D181B",
        light: "#F8F3EA",
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => undefined);

    return () => {
      active = false;
    };
  }, []);

  async function handleShare() {
    const shareUrl =
      typeof window !== "undefined" ? window.location.href : "";
    const shareData = {
      title: "EK PAHADI KAHANI — Aayush Joshi & Pooja Pathak",
      text: "You are warmly invited to the wedding celebrations of Aayush Joshi & Pooja Pathak in Kathgodam (25–29 January 2027).",
      url: shareUrl,
    };

    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch {
        // Fallback to clipboard copy
      }
    }

    if (typeof navigator !== "undefined" && navigator.clipboard) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    }
  }

  async function handleDownloadImage() {
    if (downloading) return;
    setDownloading(true);
    try {
      const targetUrl =
        typeof window !== "undefined"
          ? window.location.origin + window.location.pathname
          : "https://ek-pahadi-kahani.vercel.app";

      const blob = await generateDigitalInvitePng(targetUrl);
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "Aayush-Pooja-Wedding-Invitation.png";
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1500);
    } finally {
      setDownloading(false);
    }
  }

  return (
    <section
      id="invitation"
      className="relative overflow-hidden bg-[#091318] px-4 py-24 sm:px-8 sm:py-32 text-[#F8F3EA]"
    >
      <div className="mx-auto max-w-5xl">
        <div className="no-print flex flex-col items-center text-center mb-12">
          <span className="text-[11px] font-semibold uppercase tracking-[0.34em] text-[#EAB949]">
            Final Keepsake
          </span>
          <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#F8F3EA]">
            The Digital Invitation
          </h2>
        </div>

        {/* Ceremonial Aipan & Rangwali Pichora Digital Card */}
        <div className="relative overflow-hidden rounded-3xl border-2 border-[#D99B26]/55 bg-[#F8F3EA] p-3 sm:p-5 text-[#1A1614] shadow-[0_32px_90px_rgba(0,0,0,0.5)]">
          {/* Rangwali Pichora outer trim */}
          <div className="pichora-pattern rounded-2xl p-2 sm:p-3">
            <div className="rounded-xl border border-[#9A2A1D]/30 bg-[#F8F3EA] px-5 py-10 sm:px-10 sm:py-12">
              <div className="grid gap-10 lg:grid-cols-12 items-center">
                {/* Left ceremonial details */}
                <div className="lg:col-span-7 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-3">
                    <AipanMotif
                      variant="mandala"
                      tone="geru"
                      className="h-14 w-14 shrink-0"
                    />
                    <div>
                      <p className="font-[family-name:var(--font-devanagari)] text-base text-[#9A2A1D]">
                        ॥ शुभ विवाह निमंत्रण ॥
                      </p>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#6B5A50]">
                        {WEDDING_CONFIG.familiesDisplay}
                      </p>
                    </div>
                  </div>

                  <p className="mt-7 text-[11px] font-medium uppercase tracking-[0.3em] text-[#9A2A1D]">
                    Cordially Invite You To Celebrate
                  </p>

                  <h3 className="mt-3 flex flex-wrap items-baseline justify-center lg:justify-start gap-x-3 gap-y-1 font-serif text-3xl sm:text-4xl xl:text-[2.65rem] leading-tight font-normal text-[#1A1614]">
                    <span className="whitespace-nowrap">
                      {WEDDING_CONFIG.couple.groom.fullName}
                    </span>
                    <span className="font-serif italic text-[#9A2A1D]">
                      &amp;
                    </span>
                    <span className="whitespace-nowrap">
                      {WEDDING_CONFIG.couple.bride.fullName}
                    </span>
                  </h3>

                  <div className="mt-3 flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] text-[#4E423B]">
                    <span className="whitespace-nowrap">
                      {WEDDING_CONFIG.weddingDatesDisplay}
                    </span>
                    <span aria-hidden="true" className="text-[#9A2A1D]">
                      •
                    </span>
                    <span className="whitespace-nowrap">
                      {WEDDING_CONFIG.locationDisplay}
                    </span>
                  </div>

                  {/* Well-spaced ceremony directory */}
                  <div className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2 border-y border-[#9A2A1D]/20 py-5 text-left">
                    {WEDDING_CONFIG.events.map((ev) => (
                      <div key={ev.id} className="space-y-0.5">
                        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5">
                          <span className="font-semibold text-xs text-[#9A2A1D]">
                            {ev.name}
                          </span>
                          <span className="text-[11px] font-medium text-[#4E423B] whitespace-nowrap">
                            {ev.dateLabel.split(",")[1]?.trim()} · {ev.timeLabel}
                          </span>
                        </div>
                        <p className="text-[11px] text-[#6B5A50]">
                          {ev.venue}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Family Contact Numbers + Scannable Keepsake QR */}
                  <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#4E423B]">
                    <div className="flex flex-col items-center lg:items-start gap-2">
                      <span className="font-semibold uppercase tracking-[0.2em] text-[#9A2A1D]">
                        Family Contacts
                      </span>
                      <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
                        {WEDDING_CONFIG.contacts.map((contact) => (
                          <a
                            key={contact.phone}
                            href={`tel:${contact.phone}`}
                            className="inline-flex items-center gap-1.5 rounded-full border border-[#9A2A1D]/25 bg-[#EFE5D3] px-3.5 py-1.5 font-medium text-[#1A1614] hover:border-[#9A2A1D] hover:text-[#9A2A1D] transition-colors"
                          >
                            <Phone className="h-3 w-3 text-[#9A2A1D]" />
                            {contact.phone}
                          </a>
                        ))}
                      </div>
                    </div>

                    {/* Scannable QR Code for live map & calendar */}
                    <div className="flex items-center justify-center gap-3 rounded-xl border border-[#9A2A1D]/25 bg-[#EFE5D3]/75 px-3 py-2 self-center sm:self-auto">
                      {qrDataUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={qrDataUrl}
                          alt="QR code linking to Ek Pahadi Kahani interactive invitation"
                          className="h-14 w-14 rounded-md border border-[#9A2A1D]/20 bg-[#F8F3EA]"
                        />
                      ) : (
                        <div className="flex h-14 w-14 items-center justify-center rounded-md border border-[#9A2A1D]/20 bg-[#F8F3EA] text-[#9A2A1D]">
                          <QrCode className="h-6 w-6 opacity-60" />
                        </div>
                      )}
                      <div className="text-left">
                        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#9A2A1D]">
                          Scan Invite
                        </p>
                        <p className="text-[10px] leading-snug text-[#5E4F47] max-w-[110px]">
                          Live countdown, maps &amp; calendar
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right classic couple portrait */}
                <div className="lg:col-span-5 flex justify-center">
                  <div className="relative aspect-[3/4] w-full max-w-xs overflow-hidden rounded-2xl border-2 border-[#9A2A1D]/30 bg-[#13221C] shadow-xl">
                    <Image
                      src={portrait.src}
                      alt={portrait.alt}
                      fill
                      sizes="(max-width: 1024px) 80vw, 25vw"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="no-print mt-9 flex flex-wrap items-center justify-center gap-3 border-t border-[#9A2A1D]/15 pt-7">
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-2 rounded-full bg-[#9A2A1D] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#F8F3EA] hover:bg-[#7D2016] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4" />
                      Invitation Link Copied
                    </>
                  ) : (
                    <>
                      <Share2 className="h-4 w-4" />
                      Share Invitation
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void handleDownloadImage()}
                  disabled={downloading}
                  className="inline-flex items-center gap-2 rounded-full border border-[#1A1614]/25 px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#1A1614] hover:border-[#9A2A1D] hover:text-[#9A2A1D] transition-colors disabled:opacity-60"
                >
                  <Download className="h-4 w-4" />
                  {downloading
                    ? "Preparing Invite..."
                    : "Download Invite Image"}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="no-print mt-14 space-y-6 border-t border-[#F8F3EA]/10 pt-8 text-xs text-[#E9ECEB]/65">
          {/* Creative Brother Signature Plaque */}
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
        </footer>
      </div>
    </section>
  );
}
