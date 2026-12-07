/**
 * Synthesizes authentic Himalayan mountain chimes, brass temple bells, and a
 * warm bansuri-inspired Pahadi folk melody fallback when an MP3 asset is empty
 * or unavailable.
 */

export function playBrassTempleBell(): void {
  if (typeof window === "undefined") return;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return;

  try {
    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.28, now);
    master.connect(ctx.destination);

    const partials = [
      { freq: 528, gain: 0.5, decay: 3.4 },
      { freq: 1056, gain: 0.25, decay: 2.5 },
      { freq: 1568, gain: 0.16, decay: 1.8 },
      { freq: 2145, gain: 0.1, decay: 1.2 },
      { freq: 2890, gain: 0.05, decay: 0.7 },
    ];

    for (const p of partials) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(p.freq, now);

      g.gain.setValueAtTime(0.0001, now);
      g.gain.exponentialRampToValueAtTime(p.gain, now + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, now + p.decay);

      osc.connect(g);
      g.connect(master);
      osc.start(now);
      osc.stop(now + p.decay + 0.05);
    }

    window.setTimeout(() => {
      void ctx.close().catch(() => undefined);
    }, 3800);
  } catch {
    // Ignore audio context errors if blocked by browser policy
  }
}

export interface AmbientHillSoundController {
  stop: () => void;
}

// Gentle Pahadi folk bansuri melody inspired by Kumaoni pentatonic motifs
// Frequencies in C major / Bhupali: C5=523.25, D5=587.33, E5=659.25, G5=783.99, A5=880.00, C6=1046.50
const PAHADI_MELODY: Array<{ freq: number; beats: number }> = [
  { freq: 659.25, beats: 1 }, // E5 - Be
  { freq: 783.99, beats: 1 }, // G5 - du
  { freq: 880.0, beats: 1.5 }, // A5 - pa
  { freq: 783.99, beats: 0.5 }, // G5 - ko
  { freq: 659.25, beats: 1 }, // E5 - ba
  { freq: 587.33, beats: 1 }, // D5 - ra
  { freq: 523.25, beats: 2 }, // C5 - ma-sa
  { freq: 587.33, beats: 1 }, // D5
  { freq: 659.25, beats: 1 }, // E5
  { freq: 783.99, beats: 1.5 }, // G5
  { freq: 659.25, beats: 0.5 }, // E5
  { freq: 587.33, beats: 1 }, // D5
  { freq: 523.25, beats: 1 }, // C5
  { freq: 392.0, beats: 2 }, // G4
];

export function startBeduPakoSynthFallback(): AmbientHillSoundController | null {
  if (typeof window === "undefined") return null;
  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtx) return null;

  try {
    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.0001, now);
    masterGain.gain.linearRampToValueAtTime(0.32, now + 0.8);
    masterGain.connect(ctx.destination);

    // Warm tanpura/drone pad (C3 + G3)
    const droneOscs: OscillatorNode[] = [];
    for (const freq of [130.81, 196.0]) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);
      g.gain.setValueAtTime(0.06, now);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      droneOscs.push(osc);
    }

    let stepIdx = 0;
    let nextNoteTime = now + 0.1;
    let stopped = false;
    const beatDuration = 0.42;

    const scheduleAhead = () => {
      if (stopped) return;
      while (nextNoteTime < ctx.currentTime + 0.9) {
        const note = PAHADI_MELODY[stepIdx % PAHADI_MELODY.length];
        const dur = note.beats * beatDuration;

        // Warm flute-like tone (sine + soft 2nd harmonic)
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const env = ctx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(note.freq, nextNoteTime);
        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(note.freq * 2, nextNoteTime);

        const harmGain = ctx.createGain();
        harmGain.gain.setValueAtTime(0.14, nextNoteTime);
        osc2.connect(harmGain);
        harmGain.connect(env);
        osc1.connect(env);
        env.connect(masterGain);

        env.gain.setValueAtTime(0.0001, nextNoteTime);
        env.gain.linearRampToValueAtTime(0.24, nextNoteTime + 0.06);
        env.gain.exponentialRampToValueAtTime(0.0001, nextNoteTime + dur * 0.95);

        osc1.start(nextNoteTime);
        osc2.start(nextNoteTime);
        osc1.stop(nextNoteTime + dur);
        osc2.stop(nextNoteTime + dur);

        nextNoteTime += dur;
        stepIdx += 1;
      }
    };

    scheduleAhead();
    const timer = window.setInterval(scheduleAhead, 350);

    return {
      stop: () => {
        stopped = true;
        window.clearInterval(timer);
        const stopAt = ctx.currentTime;
        masterGain.gain.cancelScheduledValues(stopAt);
        masterGain.gain.setValueAtTime(masterGain.gain.value, stopAt);
        masterGain.gain.linearRampToValueAtTime(0.0001, stopAt + 0.3);
        window.setTimeout(() => {
          try {
            for (const o of droneOscs) o.stop();
            void ctx.close();
          } catch {
            // Ignore cleanup errors
          }
        }, 350);
      },
    };
  } catch {
    return null;
  }
}
