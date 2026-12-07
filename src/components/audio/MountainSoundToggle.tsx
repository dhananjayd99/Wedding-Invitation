"use client";

import { useEffect, useRef, useState } from "react";
import { Music2, Volume2, VolumeX } from "lucide-react";
import {
  startBeduPakoSynthFallback,
  type AmbientHillSoundController,
} from "@/lib/hill-audio";

export function MountainSoundToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<AmbientHillSoundController | null>(null);
  const fadeTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const audio = new Audio("/audio/bedu-pako.webm");
    audio.loop = true;
    audio.preload = "metadata";
    audio.volume = 0;
    audioRef.current = audio;

    const handleEnded = () => setPlaying(false);
    audio.addEventListener("ended", handleEnded);

    return () => {
      if (fadeTimerRef.current !== null) {
        window.clearInterval(fadeTimerRef.current);
      }
      audio.removeEventListener("ended", handleEnded);
      audio.pause();
      audio.src = "";
      audioRef.current = null;
      synthRef.current?.stop();
      synthRef.current = null;
    };
  }, []);

  function fadeVolume(target: number, onDone?: () => void) {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeTimerRef.current !== null) {
      window.clearInterval(fadeTimerRef.current);
    }

    fadeTimerRef.current = window.setInterval(() => {
      const diff = target - audio.volume;
      if (Math.abs(diff) <= 0.05) {
        audio.volume = target;
        if (fadeTimerRef.current !== null) {
          window.clearInterval(fadeTimerRef.current);
          fadeTimerRef.current = null;
        }
        onDone?.();
        return;
      }
      audio.volume = Math.max(
        0,
        Math.min(1, audio.volume + Math.sign(diff) * 0.05)
      );
    }, 35);
  }

  async function toggleSound() {
    const audio = audioRef.current;

    if (playing) {
      setPlaying(false);
      if (synthRef.current) {
        synthRef.current.stop();
        synthRef.current = null;
      }
      if (audio && !audio.paused) {
        fadeVolume(0, () => {
          audio.pause();
        });
      }
      return;
    }

    // Try playing the real MP3 first; if empty/unplayable, fall back cleanly to
    // the synthesized Bedu Pako folk flute arrangement so audio always works.
    if (audio) {
      try {
        audio.volume = 0;
        await audio.play();
        setPlaying(true);
        fadeVolume(0.55);
        return;
      } catch {
        // Fallback below when MP3 is 0 bytes or unsupported
      }
    }

    const synth = startBeduPakoSynthFallback();
    if (synth) {
      synthRef.current = synth;
      setPlaying(true);
    }
  }

  return (
    <button
      type="button"
      onClick={() => void toggleSound()}
      aria-pressed={playing}
      aria-label={
        playing
          ? "Pause Bedu Pako instrumental"
          : "Play Bedu Pako instrumental"
      }
      className={`no-print fixed bottom-5 left-5 z-40 inline-flex items-center gap-2.5 rounded-full border px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] backdrop-blur-md shadow-lg transition-all ${
        playing
          ? "border-[#EAB949] bg-[#0B1215]/92 text-[#EAB949]"
          : "border-[#F8F3EA]/25 bg-[#0B1215]/78 text-[#F8F3EA]/90 hover:border-[#EAB949]/60 hover:text-[#EAB949]"
      }`}
    >
      {playing ? (
        <Volume2 className="h-3.5 w-3.5 text-[#EAB949]" />
      ) : (
        <VolumeX className="h-3.5 w-3.5 opacity-80" />
      )}
      <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px]">
        <Music2 className="h-3 w-3 opacity-80" />
        {playing ? "Bedu Pako · Playing" : "Bedu Pako"}
      </span>
      {playing && (
        <span aria-hidden="true" className="flex items-end gap-0.5 h-3">
          <span className="w-0.5 h-2 bg-[#EAB949] animate-pulse" />
          <span className="w-0.5 h-3 bg-[#EAB949] animate-pulse [animation-delay:150ms]" />
          <span className="w-0.5 h-1.5 bg-[#EAB949] animate-pulse [animation-delay:300ms]" />
        </span>
      )}
    </button>
  );
}
