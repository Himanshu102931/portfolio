import Link from "next/link";
import type { ProjectMeta } from "@/lib/projects";

export default function ProjectCard({ project }: { project: ProjectMeta }) {
  return (
    <article className="group border-t border-line py-7 first:border-t-0 first:pt-0">
      <p className="font-mono text-xs text-muted">
        {project.year} <span className="text-accent">/</span> {project.label}
      </p>
      <h3 className="mt-2 font-serif text-2xl">
        <Link href={`/projects/${project.slug}`} className="hover:text-accent">
          {project.title}
        </Link>
      </h3>
      <p className="mt-2 max-w-read text-muted">{project.summary}</p>
      <p className="mt-3 font-mono text-sm">
        <Link href={`/projects/${project.slug}`} className="text-accent hover:underline">
          Read the case study
        </Link>
      </p>
    </article>
  );
}
