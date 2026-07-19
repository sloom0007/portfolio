"use client";

import Reveal from "@/components/content/Reveal";

const CLUSTERS = [
  {
    title: "Agentic AI",
    accent: "border-teal-300/30 text-teal-200",
    dot: "bg-teal-300",
    skills: [
      "LangGraph",
      "RAG",
      "Text-to-SQL pipelines",
      "Multi-agent orchestration",
      "FastAPI",
      "PostgreSQL",
      "Redis",
      "Kafka",
    ],
  },
  {
    title: "Web / Product Engineering",
    accent: "border-sky-300/30 text-sky-200",
    dot: "bg-sky-300",
    skills: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "React Native",
      "Prisma",
      "PostgreSQL RLS",
      "Tailwind",
    ],
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="relative flex min-h-screen items-center px-6 py-24"
    >
      <div className="mx-auto w-full max-w-4xl">
        <Reveal>
          <div className="glass max-w-2xl rounded-2xl p-8">
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.4em] text-teal-300/70">
              About
            </p>
            <p className="text-base leading-relaxed text-neutral-300">
              2CP (2nd-year preparatory cycle) student at ESI Algiers. AI dev
              member at CSE Club, active in GDG Algiers and ESI&apos;s AI Club.
              Currently in DSIP4, a 6-week intensive data science program run
              by MajesEye in partnership with Djezzy.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-6 sm:grid-cols-2">
          {CLUSTERS.map((cluster, i) => (
            <Reveal key={cluster.title} delay={0.15 * (i + 1)}>
              <div className={`glass rounded-2xl border p-6 ${cluster.accent}`}>
                <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.3em]">
                  {cluster.title}
                </h3>
                <ul className="flex flex-wrap gap-2">
                  {cluster.skills.map((skill) => (
                    <li
                      key={skill}
                      className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-300"
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${cluster.dot}`}
                      />
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
