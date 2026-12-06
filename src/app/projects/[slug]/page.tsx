import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProject, getProjects } from "@/lib/projects";
import { getProjectMascot } from "@/lib/mascot";
import MascotBadge from "@/components/MascotBadge";
import ProjectGallery from "@/components/ProjectGallery";
import MstShapeExplorer from "@/components/MstShapeExplorer";
import Reveal from "@/components/Reveal";

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.meta.title,
    description: project.meta.summary,
    alternates: { canonical: `/projects/${project.meta.slug}` },
  };
}

export default async function CaseStudy({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const { meta, content } = project;
  const companion = getProjectMascot(meta.slug);

  return (
    <article className="case-layout pb-8 pt-8 sm:pt-12">
      <Link href="/projects" className="case-back">
        <span aria-hidden="true">←</span>&nbsp; All projects
      </Link>
      <header className="case-header">
        <div className="case-header-layout">
          <div className="case-header-copy">
            <div className="case-title-row">
              <h1 className="editorial-title">{meta.title}</h1>
              <MascotBadge
                {...companion}
                className="case-companion-badge"
              />
            </div>
            <p className="project-meta mt-4">{meta.year} <span aria-hidden="true">/</span> {meta.label}</p>
            <p className="case-summary">{meta.summary}</p>
            <div className="case-stack">
              <p>Built with: {meta.stack}</p>
              <div className="case-links">
                <a className="text-link" href={meta.repo} target="_blank" rel="noopener noreferrer">
                  View repository <span aria-hidden="true">↗</span>
                </a>
                {meta.demo && (
                  <a className="text-link" href={meta.demo} target="_blank" rel="noopener noreferrer">
                    Open live demo <span aria-hidden="true">↗</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>
      <Reveal>
        <ProjectGallery slug={meta.slug} title={meta.title} />
      </Reveal>
      <Reveal>
        <div className="case">
          <MDXRemote source={content} />
        </div>
      </Reveal>
      {meta.slug === "mst-vs-kmeans" && (
        <Reveal>
          <section className="case-experiment" aria-labelledby="experiment-heading">
            <p className="eyebrow">Interactive browser lab</p>
            <h2 id="experiment-heading" className="editorial-title">See the algorithms respond.</h2>
            <p className="text-muted">
              This separate, seeded demo runs browser-side versions of Prim&apos;s MST edge cut and K-Means++.
              ARI compares predictions with generated labels (1.00 is exact agreement; inlier ARI excludes
              injected outliers). These are single-run illustrations, not benchmarks from the Python research app.
            </p>
            <MstShapeExplorer />
          </section>
        </Reveal>
      )}
    </article>
  );
}
