import Link from "next/link";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import FocusClock from "@/components/FocusClock";

const btn =
  "inline-block rounded border px-5 py-2.5 font-mono text-sm transition-colors";

export default function Home() {
  const projects = getProjects();

  return (
    <div className="space-y-24">
      <section className="max-w-read">
        <p className="font-mono text-xs uppercase tracking-widest text-accent">
          {site.name}
        </p>
        <h1 className="mt-4 font-serif text-4xl leading-[1.15] sm:text-6xl">{site.hero.line}</h1>
        <p className="mt-6 text-lg text-muted">{site.hero.intro}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/projects" className={`${btn} border-accent bg-accent text-page hover:bg-ink hover:border-ink`}>
            Projects
          </Link>
          {site.resumeUrl && (
            <a href={site.resumeUrl} className={`${btn} border-line text-ink hover:border-accent hover:text-accent`}>
              Resume
            </a>
          )}
          <Link href="/contact" className={`${btn} border-line text-ink hover:border-accent hover:text-accent`}>
            Contact
          </Link>
        </div>
        <div className="mt-10">
          <FocusClock />
        </div>
      </section>

      <Reveal>
        <section aria-labelledby="featured">
          <h2 id="featured" className="mb-8 font-mono text-xs uppercase tracking-widest text-muted">
            Featured projects
          </h2>
          <div className="max-w-read">
            {projects.map((p) => (
              <ProjectCard key={p.slug} project={p} />
            ))}
          </div>
          <p className="mt-6 font-mono text-sm">
            <Link href="/projects" className="text-accent hover:underline">
              All projects
            </Link>
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="about" className="max-w-read">
          <h2 id="about" className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
            About
          </h2>
          <p className="text-lg">{site.shortBio}</p>
          <p className="mt-4 font-mono text-sm">
            <Link href="/about" className="text-accent hover:underline">
              More about me
            </Link>
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="exp" className="max-w-read">
          <h2 id="exp" className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
            Experience
          </h2>
          <ul className="divide-y divide-line">
            {site.work.slice(0, 3).map((w) => (
              <li key={w.org} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
                <span className="w-44 shrink-0 font-mono text-xs text-muted">{w.when}</span>
                <span>
                  {w.role}, <span className="text-muted">{w.org}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 font-mono text-sm">
            <Link href="/experience" className="text-accent hover:underline">
              Full timeline and skills
            </Link>
          </p>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="now" className="max-w-read rounded border border-line bg-surface p-6">
          <h2 id="now" className="font-mono text-xs uppercase tracking-widest text-accent">
            Now
          </h2>
          <p className="mt-3">{site.now.learning[0]}</p>
          <p className="mt-1 text-muted">{site.now.building[0]}</p>
          <p className="mt-4 font-mono text-sm">
            <Link href="/now" className="text-accent hover:underline">
              What I'm doing this month
            </Link>
          </p>
        </section>
      </Reveal>
    </div>
  );
}
