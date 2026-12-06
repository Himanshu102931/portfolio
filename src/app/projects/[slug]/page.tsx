import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getProject, getProjects } from "@/lib/projects";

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
  return { title: project.meta.title, description: project.meta.summary };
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

  return (
    <article className="max-w-read">
      <p className="font-mono text-sm">
        <Link href="/projects" className="text-muted hover:text-accent">
          Back to projects
        </Link>
      </p>

      <header className="mt-8">
        <p className="font-mono text-xs text-muted">
          {meta.year} <span className="text-accent">/</span> {meta.label}
        </p>
        <h1 className="mt-2 font-serif text-4xl leading-tight sm:text-5xl">{meta.title}</h1>
        <p className="mt-4 text-lg text-muted">{meta.summary}</p>
        <p className="mt-4 font-mono text-xs text-muted">Built with: {meta.stack}</p>
      </header>

      <div className="case mt-6">
        <MDXRemote source={content} />

        <h2>Demo</h2>
        {meta.demo ? (
          <p>
            <a href={meta.demo} target="_blank" rel="noopener noreferrer">
              Open the live demo
            </a>
          </p>
        ) : (
          <p>A live demo link will be added here once it is confirmed working.</p>
        )}

        <h2>Repository</h2>
        <p>
          <a href={meta.repo} target="_blank" rel="noopener noreferrer">
            {meta.repo.replace("https://github.com/", "github.com/")}
          </a>
        </p>
      </div>
    </article>
  );
}
