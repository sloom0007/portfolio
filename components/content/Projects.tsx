"use client";

import Reveal from "@/components/content/Reveal";
import ProjectCard from "@/components/content/ProjectCard";
import { PROJECTS } from "@/lib/projects";

/**
 * Each project occupies a full screen, matching its own camera node in the
 * 3D journey. Cards alternate sides so the structures stay visible.
 */
export default function Projects() {
  return (
    <section id="projects" className="relative px-6">
      {PROJECTS.map((project, i) => (
        <div
          key={project.id}
          className="mx-auto flex min-h-screen w-full max-w-5xl items-center py-24"
        >
          <Reveal className="w-full">
            {i === 0 && (
              <p className="mb-6 font-mono text-xs uppercase tracking-[0.4em] text-amber-300/70">
                Projects
              </p>
            )}
            <ProjectCard
              project={project}
              align={i % 2 === 0 ? "left" : "right"}
            />
          </Reveal>
        </div>
      ))}
    </section>
  );
}
