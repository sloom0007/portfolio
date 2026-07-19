import { create } from "zustand";
import { WAYPOINT_SECTION } from "@/lib/scenePath";

export const SECTIONS = ["hero", "about", "projects", "contact"] as const;
export type Section = (typeof SECTIONS)[number];

interface ScrollState {
  /** Normalized scroll progress across the whole page, 0 → 1 */
  progress: number;
  /** Index into SECTIONS for the section currently in focus */
  activeSection: number;
  /** Lenis scroll velocity (px/frame, smoothed) */
  velocity: number;
  /** True once the WebGL scene has rendered its first frame */
  sceneReady: boolean;
  setSceneReady: () => void;
  setScroll: (progress: number, velocity: number) => void;
}

export const useScrollStore = create<ScrollState>((set) => ({
  progress: 0,
  activeSection: 0,
  velocity: 0,
  sceneReady: false,
  setSceneReady: () => set({ sceneReady: true }),
  setScroll: (progress, velocity) => {
    const waypoint = Math.round(progress * (WAYPOINT_SECTION.length - 1));
    set({
      progress,
      velocity,
      activeSection: WAYPOINT_SECTION[waypoint],
    });
  },
}));
