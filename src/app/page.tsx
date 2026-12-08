import { HeaderNav } from "@/components/navigation/HeaderNav";
import { MountainProgressRail } from "@/components/navigation/MountainProgressRail";
import { MountainSoundToggle } from "@/components/audio/MountainSoundToggle";
import { HeroSection } from "@/components/chapters/HeroSection";
import { ChapterOne } from "@/components/chapters/ChapterOne";
import { ChapterTwo } from "@/components/chapters/ChapterTwo";
import { KumaoniVillage } from "@/components/chapters/KumaoniVillage";
import { CelebrationsChapter } from "@/components/chapters/CelebrationsChapter";
import { EditorialGallery } from "@/components/chapters/EditorialGallery";
import { PahadiDictionary } from "@/components/chapters/PahadiDictionary";
import { GoluDevtaShrine } from "@/components/chapters/GoluDevtaShrine";
import { DigitalInvitation } from "@/components/chapters/DigitalInvitation";
import { CinematicCountdown } from "@/components/countdown/CinematicCountdown";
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

        {/* Chapter 03 — Interactive Kumaoni Village */}
        <KumaoniVillage />

        {/* Chapter 04 — The Wedding Ledger (Chholiya, Dhol-Damau & Celebrations) */}
        <CelebrationsChapter />

        {/* Chapter 05 — Editorial Portraits */}
        <EditorialGallery />

        {/* Cultural Keepsake — Interactive Pahadi Dictionary */}
        <PahadiDictionary />

        {/* Sacred Tradition — Golu Devta Brass Bell Shrine */}
        <GoluDevtaShrine />

        {/* Final Keepsake — The Digital Invitation with Scannable QR */}
        <DigitalInvitation />

        {/* 2. Cinematic Countdown — Moved to the final page */}
        <CinematicCountdown />
      </main>

      <SiteFooter />
    </div>
  );
}
