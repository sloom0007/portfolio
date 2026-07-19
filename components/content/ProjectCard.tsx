"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/projects";

export default function ProjectCard({
  project,
  align,
}: {
  project: Project;
  align: "left" | "right";
}) {
  const [open, setOpen] = useState(false);

  return (
    <div
      className={`flex w-full ${align === "right" ? "justify-end" : "justify-start"}`}
    >
      <motion.article
        layout
        transition={{ layout: { duration: 0.45, ease: [0.22, 1, 0.36, 1] } }}
        className={`glass w-full rounded-2xl p-7 sm:p-8 ${
          project.flagship ? "max-w-2xl" : "max-w-xl"
        }`}
        style={{ borderColor: `${project.accent}33` }}
      >
        <motion.div layout="position">
          <div className="mb-3 flex flex-wrap items-center gap-3">
            <h3 className="text-2xl font-semibold tracking-tight text-neutral-50">
              {project.name}
            </h3>
            {project.flagship && (
              <span
                className="rounded-full border px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em]"
                style={{ borderColor: `${project.accent}55`, color: project.accent }}
              >
                Flagship
              </span>
            )}
            {project.status && (
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
                {project.status}
              </span>
            )}
          </div>

          <p className="text-sm leading-relaxed text-neutral-300 sm:text-base">
            {project.oneLiner}
          </p>

          <ul className="mt-4 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-neutral-400"
              >
                {item}
              </li>
            ))}
          </ul>

          <button
            onClick={() => setOpen((v) => !v)}
            className="mt-5 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.25em] transition-colors"
            style={{ color: project.accent }}
            aria-expanded={open}
          >
            <span
              className={`inline-block transition-transform duration-300 ${open ? "rotate-45" : ""}`}
            >
              +
            </span>
            {open ? "Close case study" : "View case study"}
          </button>
        </motion.div>

        <AnimatePresence initial={false}>
          {open && (
            <motion.div
              key="details"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <ul className="mt-5 space-y-3 border-t border-white/10 pt-5">
                {project.details.map((detail, i) => (
                  <li
                    key={i}
                    className="flex gap-3 text-sm leading-relaxed text-neutral-400"
                  >
                    <span
                      className="mt-2 h-1 w-1 shrink-0 rounded-full"
                      style={{ backgroundColor: project.accent }}
                    />
                    {detail}
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.article>
    </div>
  );
}
