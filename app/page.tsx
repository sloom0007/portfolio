"use client";

import dynamic from "next/dynamic";
import SmoothScroll from "@/components/SmoothScroll";
import { SECTIONS } from "@/lib/useScrollStore";

// Lazy-load the WebGL canvas client-side only — three.js can't render on the server.
const ScrollScene = dynamic(() => import("@/components/ScrollScene"), {
  ssr: false,
});

export default function Home() {
  return (
    <SmoothScroll>
      <ScrollScene />
      <main className="relative z-10">
        {SECTIONS.map((section) => (
          <section
            key={section}
            id={section}
            className="flex min-h-screen items-center justify-center"
          >
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-neutral-500">
              {section}
            </p>
          </section>
        ))}
      </main>
    </SmoothScroll>
  );
}
