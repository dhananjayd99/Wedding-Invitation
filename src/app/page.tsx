import { HeaderNav } from "@/components/navigation/HeaderNav";
import { MountainProgressRail } from "@/components/navigation/MountainProgressRail";
import { MountainSoundToggle } from "@/components/audio/MountainSoundToggle";
import { HeroSection } from "@/components/chapters/HeroSection";
import { ChapterOne } from "@/components/chapters/ChapterOne";
import { ChapterTwo } from "@/components/chapters/ChapterTwo";
import { CelebrationsChapter } from "@/components/chapters/CelebrationsChapter";
import { EditorialGallery } from "@/components/chapters/EditorialGallery";
import { PahadiDictionary } from "@/components/chapters/PahadiDictionary";
import { GoluDevtaShrine } from "@/components/chapters/GoluDevtaShrine";
import { DigitalInvitation } from "@/components/chapters/DigitalInvitation";
import { CinematicCountdown } from "@/components/countdown/CinematicCountdown";
import { KumaoniVillage } from "@/components/chapters/KumaoniVillage";
import { SiteFooter } from "@/components/chapters/SiteFooter";

export default function HomePage() {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden">
      <HeaderNav />
      <MountainProgressRail />
      <MountainSoundToggle />

      <main>
        {/* Opening Hero + 1. Compact Hero Countdown */}
        <HeroSection />

        {/* Chapter 01 — The Himalayan Beginning */}
        <ChapterOne />

        {/* Chapter 02 — Two Families, One Story */}
        <ChapterTwo />

        {/* The Wedding Ledger (Chholiya, Dhol-Damau & Celebrations) */}
        <CelebrationsChapter />

        {/* Editorial Portraits */}
        <EditorialGallery />

        {/* Sacred Tradition — Golu Devta Brass Bell Shrine */}
        <GoluDevtaShrine />

        {/* Cultural Keepsake — Interactive Pahadi Dictionary */}
        <PahadiDictionary />

        {/* Final Keepsake — The Digital Invitation with Scannable QR */}
        <DigitalInvitation />

        {/* 2. Cinematic Countdown — The Mountains Are Waiting */}
        <CinematicCountdown />

        {/* Last Page — The Kumaoni Village */}
        <KumaoniVillage />
      </main>

      <SiteFooter />
    </div>
  );
}
