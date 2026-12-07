import { WEDDING_CONFIG } from "@/config/wedding";

export type CountdownPhase = "counting" | "celebrating" | "forever";

export interface CountdownUnits {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface WeddingCountdownState {
  phase: CountdownPhase;
  units: CountdownUnits;
  message: string | null;
  targetIso: string;
  receptionIso: string;
  timezone: string;
}

export const SWAL_PATHAI_TARGET_MS = Date.parse(
  WEDDING_CONFIG.countdown.swalPathaiTargetIso
);

export const RECEPTION_TARGET_MS = Date.parse(
  WEDDING_CONFIG.countdown.receptionTargetIso
);

/**
 * Computes the shared countdown state against Asia/Kolkata (IST) epoch timestamps.
 * Never returns negative countdown values; transitions automatically at Swal Pathai
 * and Reception start times.
 */
export function computeWeddingCountdownState(
  nowMs: number
): WeddingCountdownState {
  if (nowMs >= RECEPTION_TARGET_MS) {
    return {
      phase: "forever",
      units: { days: 0, hours: 0, minutes: 0, seconds: 0 },
      message: WEDDING_CONFIG.countdown.messages.forever,
      targetIso: WEDDING_CONFIG.countdown.swalPathaiTargetIso,
      receptionIso: WEDDING_CONFIG.countdown.receptionTargetIso,
      timezone: WEDDING_CONFIG.countdown.timezone,
    };
  }

  if (nowMs >= SWAL_PATHAI_TARGET_MS) {
    return {
      phase: "celebrating",
      units: { days: 0, hours: 0, minutes: 0, seconds: 0 },
      message: WEDDING_CONFIG.countdown.messages.celebrating,
      targetIso: WEDDING_CONFIG.countdown.swalPathaiTargetIso,
      receptionIso: WEDDING_CONFIG.countdown.receptionTargetIso,
      timezone: WEDDING_CONFIG.countdown.timezone,
    };
  }

  const remainingMs = Math.max(0, SWAL_PATHAI_TARGET_MS - nowMs);
  const totalSeconds = Math.floor(remainingMs / 1000);

  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  return {
    phase: "counting",
    units: { days, hours, minutes, seconds },
    message: null,
    targetIso: WEDDING_CONFIG.countdown.swalPathaiTargetIso,
    receptionIso: WEDDING_CONFIG.countdown.receptionTargetIso,
    timezone: WEDDING_CONFIG.countdown.timezone,
  };
}

export function padUnit(value: number, minDigits = 2): string {
  return String(Math.max(0, value)).padStart(minDigits, "0");
}

export function formatIstReference(dateIso: string): string {
  const date = new Date(dateIso);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(date);
}
