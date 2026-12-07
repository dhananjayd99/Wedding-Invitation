"use client";

import React, {
  createContext,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import {
  computeWeddingCountdownState,
  SWAL_PATHAI_TARGET_MS,
  type WeddingCountdownState,
} from "@/lib/countdown";

interface CountdownContextValue {
  mounted: boolean;
  countdown: WeddingCountdownState;
}

const INITIAL_SSR_STATE: WeddingCountdownState =
  computeWeddingCountdownState(SWAL_PATHAI_TARGET_MS - 1000);

const CountdownContext = createContext<CountdownContextValue | null>(null);

// Shared module-level 1-second ticker store for useSyncExternalStore
let currentSecondEpochMs = Math.floor(Date.now() / 1000) * 1000;
let intervalId: number | null = null;
const listeners = new Set<() => void>();

function notifyListeners() {
  const nextSecond = Math.floor(Date.now() / 1000) * 1000;
  if (nextSecond !== currentSecondEpochMs) {
    currentSecondEpochMs = nextSecond;
    for (const listener of listeners) {
      listener();
    }
  }
}

function handleVisibilityChange() {
  if (document.visibilityState === "visible") {
    notifyListeners();
  }
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);

  if (listeners.size === 1 && typeof window !== "undefined") {
    currentSecondEpochMs = Math.floor(Date.now() / 1000) * 1000;
    intervalId = window.setInterval(notifyListeners, 1000);
    document.addEventListener("visibilitychange", handleVisibilityChange);
  }

  return () => {
    listeners.delete(listener);
    if (listeners.size === 0 && typeof window !== "undefined") {
      if (intervalId !== null) {
        window.clearInterval(intervalId);
        intervalId = null;
      }
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    }
  };
}

function getClientSnapshot(): number {
  return currentSecondEpochMs;
}

function getServerSnapshot(): number | null {
  return null;
}

/**
 * Provides a single shared 1-second timer across the entire application via
 * useSyncExternalStore so both countdown displays stay synchronized without
 * duplicate intervals or Next.js hydration mismatches.
 */
export function CountdownProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const clientEpochMs = useSyncExternalStore(
    subscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const value = useMemo<CountdownContextValue>(() => {
    if (clientEpochMs === null) {
      return {
        mounted: false,
        countdown: INITIAL_SSR_STATE,
      };
    }
    return {
      mounted: true,
      countdown: computeWeddingCountdownState(clientEpochMs),
    };
  }, [clientEpochMs]);

  return (
    <CountdownContext.Provider value={value}>
      {children}
    </CountdownContext.Provider>
  );
}

export function useWeddingCountdown(): CountdownContextValue {
  const ctx = useContext(CountdownContext);
  if (!ctx) {
    throw new Error(
      "useWeddingCountdown must be used within a CountdownProvider"
    );
  }
  return ctx;
}
