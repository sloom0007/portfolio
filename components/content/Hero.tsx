"use client";

import Reveal from "@/components/content/Reveal";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex h-screen flex-col items-center justify-center px-6"
    >
      <Reveal className="max-w-3xl text-center">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-sky-300/70">
          Belacel Islem · aka Sloom
        </p>
        <h1 className="text-4xl font-semibold leading-tight tracking-tight text-neutral-50 sm:text-6xl">
          Building agentic AI systems
          <br />
          <span className="text-neutral-400">and full-stack products.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-sm leading-relaxed text-neutral-400 sm:text-base">
          2nd-year student at ESI Algiers (École Nationale Supérieure
          d&apos;Informatique).
        </p>
      </Reveal>

      {/* scroll cue: a falling spark along a thin track, echoing the
          scene's pulse-style idle motion */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
        <div className="relative h-16 w-px overflow-hidden bg-white/10">
          <span className="scroll-cue-spark absolute left-0 top-0 h-6 w-px bg-sky-300/80" />
        </div>
        <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-500">
          scroll
        </p>
      </div>
    </section>
  );
}
