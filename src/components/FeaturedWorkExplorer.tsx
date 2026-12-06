"use client";

import { useState } from "react";
import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";
import MascotBadge from "@/components/MascotBadge";
import { getProjectMascot } from "@/lib/mascot";
import ProjectCover from "@/components/ProjectCover";

export default function FeaturedWorkExplorer({ projects }: { projects: ProjectMeta[] }) {
  const [selectedSlug, setSelectedSlug] = useState(projects[0]?.slug);
  const selectedProject = projects.find((project) => project.slug === selectedSlug) ?? projects[0];

  if (!selectedProject) return null;

  const titleId = `featured-work-${selectedProject.slug}`;
  const companion = getProjectMascot(selectedProject.slug);

  return (
    <div className="featured-work">
      <div className="featured-work-controls" role="group" aria-label="Choose a project to preview">
        {projects.map((project) => (
          <button
            className="featured-work-control"
            type="button"
            key={project.slug}
            aria-pressed={project.slug === selectedProject.slug}
            aria-controls="featured-work-preview"
            onClick={() => setSelectedSlug(project.slug)}
          >
            {project.title}
          </button>
        ))}
      </div>
      <article
        className="featured-work-preview"
        id="featured-work-preview"
        aria-labelledby={titleId}
      >
        <div className="featured-work-copy" aria-live="polite">
          <p className="project-meta">
            {selectedProject.year} <span aria-hidden="true">/</span> {selectedProject.label}
          </p>
          <div className="project-title-row featured-title-row">
            <h3 id={titleId} className="project-title">{selectedProject.title}</h3>
            <MascotBadge
              {...companion}
              className="project-info-badge featured-info-badge"
            />
          </div>
          <p className="project-summary">{selectedProject.summary}</p>
          <p className="project-stack">Built with: {selectedProject.stack}</p>
          <div className="project-actions">
            <Link href={`/projects/${selectedProject.slug}`} className="text-link">
              Read the case study <span aria-hidden="true">↗</span>
            </Link>
            <a className="text-link" href={selectedProject.repo} target="_blank" rel="noopener noreferrer">
              Repository <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
        <Link
          className="project-cover-link"
          href={`/projects/${selectedProject.slug}`}
          aria-label={`Open ${selectedProject.title} case study`}
        >
          <ProjectCover slug={selectedProject.slug} />
        </Link>
      </article>
    </div>
  );
}
