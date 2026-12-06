import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import PageHeading from "@/components/PageHeading";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = { title: "Projects" };

export default function ProjectsPage() {
  const featured = getProjects();

  return (
    <div className="max-w-read">
      <PageHeading
        eyebrow="Projects"
        title="Things I have built"
        lead="Every project carries an honest label (group, guided, AI-assisted) and a case study that says what I did and what I did not."
      />

      <section aria-labelledby="featured">
        <h2 id="featured" className="mb-6 font-mono text-xs uppercase tracking-widest text-muted">
          Featured, with case studies
        </h2>
        {featured.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </section>

      <section aria-labelledby="other" className="mt-16">
        <h2 id="other" className="mb-6 font-mono text-xs uppercase tracking-widest text-muted">
          Other projects
        </h2>
        {site.otherProjects.map((p) => (
          <article key={p.title} className="border-t border-line py-7 first:border-t-0 first:pt-0">
            <p className="font-mono text-xs text-muted">
              {p.year} <span className="text-accent">/</span> {p.label}
            </p>
            <h3 className="mt-2 font-serif text-2xl">{p.title}</h3>
            <p className="mt-2 text-muted">{p.summary}</p>
            <p className="mt-3 font-mono text-sm">
              <a href={p.repo} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                View repository
              </a>
            </p>
          </article>
        ))}
      </section>

      <p className="mt-16 font-mono text-sm text-muted">
        More code on{" "}
        <Link href={site.links.github} className="text-accent hover:underline">
          GitHub
        </Link>
        .
      </p>
    </div>
  );
}
