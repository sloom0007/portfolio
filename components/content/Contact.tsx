"use client";

import Reveal from "@/components/content/Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="relative flex h-screen flex-col items-center justify-center px-6"
    >
      <Reveal className="text-center">
        <div className="glass rounded-2xl px-10 py-12 sm:px-16">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.4em] text-violet-300/70">
            Contact
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-neutral-50 sm:text-4xl">
            Let&apos;s build something.
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href="https://github.com/sloom0007"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 font-mono text-xs uppercase tracking-[0.25em] text-neutral-200 transition-colors hover:border-violet-300/40 hover:text-violet-200"
            >
              GitHub · sloom0007
            </a>
            <a
              href="mailto:oi_belacel@esi.dz"
              className="rounded-full border border-white/15 bg-white/5 px-6 py-2.5 font-mono text-xs tracking-[0.15em] text-neutral-200 transition-colors hover:border-violet-300/40 hover:text-violet-200"
            >
              oi_belacel@esi.dz
            </a>
          </div>
        </div>
        <p className="mt-12 font-mono text-[10px] uppercase tracking-[0.3em] text-neutral-600">
          Belacel Islem — {new Date().getFullYear()}
        </p>
      </Reveal>
    </section>
  );
}
