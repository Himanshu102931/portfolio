"use client";

import { useState } from "react";
import type { ProjectMeta } from "@/lib/projects";
import Mascot from "@/components/Mascot";
import { getProjectMascot } from "@/lib/mascot";

type ProjectLink = Pick<ProjectMeta, "slug" | "title">;

export default function ProjectClimberNavigation({ projects }: { projects: ProjectLink[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeProject = projects[activeIndex];
  const companion = activeProject ? getProjectMascot(activeProject.slug) : null;

  if (!activeProject || !companion) return null;

  function move(direction: -1 | 1) {
    const nextIndex = activeIndex + direction;
    const nextProject = projects[nextIndex];
    if (!nextProject) return;

    const target = document.getElementById(`project-${nextProject.slug}`);
    if (!target) {
      throw new Error(`Project card not found for "${nextProject.slug}".`);
    }

    setActiveIndex(nextIndex);
    target.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
      block: "center",
    });
  }

  return (
    <div className="project-climber-navigation" role="group" aria-label="Move between case studies">
      <div className="project-climber-track" aria-hidden="true">
        <div
          className="project-climber-marker"
          style={{ transform: `translate(-50%, ${activeIndex * 24}px)` }}
        >
          <Mascot
            key={activeProject.slug}
            outfit={companion.outfit}
            pose="climb"
            variant={companion.variant}
            className="project-climber-mascot"
          />
        </div>
      </div>
      <div className="project-climber-copy">
        <p className="eyebrow">Project trail</p>
        <p className="project-climber-current" aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")} · {activeProject.title}
        </p>
        <div className="project-climber-controls">
          <button
            type="button"
            aria-label="Move up to the previous project"
            disabled={activeIndex === 0}
            onClick={() => move(-1)}
          >
            ↑
          </button>
          <button
            type="button"
            aria-label="Move down to the next project"
            disabled={activeIndex === projects.length - 1}
            onClick={() => move(1)}
          >
            ↓
          </button>
        </div>
      </div>
    </div>
  );
}
