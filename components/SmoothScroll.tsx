"use client";

import { useEffect, type ReactNode } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useScrollStore } from "@/lib/useScrollStore";

gsap.registerPlugin(ScrollTrigger);

/**
 * Mounts Lenis smooth scroll and wires it into GSAP's ScrollTrigger so
 * scroll position is the single source of truth for all animation timing.
 * Native scrolling is preserved — no scroll-jacking, no forced pagination.
 */
export default function SmoothScroll({ children }: { children: ReactNode }) {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.1,
      wheelMultiplier: 1,
      touchMultiplier: 1.5,
    });

    const setScroll = useScrollStore.getState().setScroll;

    lenis.on("scroll", (e: Lenis) => {
      ScrollTrigger.update();
      const limit = e.limit || 1;
      setScroll(Math.min(1, Math.max(0, e.scroll / limit)), e.velocity);
    });

    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
    };
  }, []);

  return <>{children}</>;
}
