import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";
import ProjectCover from "@/components/ProjectCover";

export default function ProjectCard({ project, featured = false }: { project: ProjectMeta; featured?: boolean }) {
  return (
    <article className={`project-card${featured ? " project-card-featured" : ""}`}>
      <Link
        className="project-cover-link"
        href={`/projects/${project.slug}`}
        aria-label={`Open ${project.title} case study`}
      >
        <ProjectCover slug={project.slug} />
      </Link>
      <div>
        <h3 className="project-title">
          <Link href={`/projects/${project.slug}`}>{project.title}</Link>
        </h3>
        <p className="project-summary">{project.summary}</p>
        <p className="project-meta mt-3">
          {project.year} <span aria-hidden="true">/</span> {project.label}
        </p>
        <p className="project-stack">Built with: {project.stack}</p>
        <div className="project-actions">
          <Link href={`/projects/${project.slug}`} className="text-link">
            Read the case study <span aria-hidden="true">↗</span>
          </Link>
          <a className="text-link" href={project.repo} target="_blank" rel="noopener noreferrer">
            Repository <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </article>
  );
}
