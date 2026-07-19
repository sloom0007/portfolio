import { create } from "zustand";

export const SECTIONS = ["hero", "about", "projects", "contact"] as const;
export type Section = (typeof SECTIONS)[number];

interface ScrollState {
  /** Normalized scroll progress across the whole page, 0 → 1 */
  progress: number;
  /** Index into SECTIONS for the section currently in focus */
  activeSection: number;
  /** Lenis scroll velocity (px/frame, smoothed) */
  velocity: number;
  setScroll: (progress: number, velocity: number) => void;
}

export const useScrollStore = create<ScrollState>((set) => ({
  progress: 0,
  activeSection: 0,
  velocity: 0,
  setScroll: (progress, velocity) =>
    set({
      progress,
      velocity,
      activeSection: Math.min(
        SECTIONS.length - 1,
        Math.floor(progress * SECTIONS.length),
      ),
    }),
}));
