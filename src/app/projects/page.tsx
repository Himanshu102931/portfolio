import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import PageHeading from "@/components/PageHeading";
import MascotBadge from "@/components/MascotBadge";
import { getProjectMascot } from "@/lib/mascot";
import ProjectClimberNavigation from "@/components/ProjectClimberNavigation";
import ProjectCard from "@/components/ProjectCard";
import ProjectCover from "@/components/ProjectCover";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Projects", alternates: { canonical: "/projects" } };

export default function ProjectsPage() {
  const featured = getProjects();

  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <PageHeading
        eyebrow="Projects"
        title="Things I have built"
        lead="Every project carries an honest label (group, guided, AI-assisted) and a case study that says what I did and what I did not."
      />

      <Reveal>
        <section aria-labelledby="featured" className="project-gallery-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / Selected work</p>
              <h2 id="featured" className="editorial-title">Built, tested, and learned from.</h2>
            </div>
            <span className="project-count">{String(featured.length).padStart(2, "0")} case studies</span>
          </div>
          <div className="project-gallery-layout">
            <ProjectClimberNavigation projects={featured.map(({ slug, title }) => ({ slug, title }))} />
            <div className="project-list project-grid">
              {featured.map((project, index) => (
                <ProjectCard key={project.slug} project={project} featured={index === 0} />
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="other" className="content-section">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 / Experiments</p>
              <h2 id="other" className="editorial-title">Small builds, real lessons.</h2>
            </div>
            <span className="project-count">{String(site.otherProjects.length).padStart(2, "0")} more projects</span>
          </div>
          <div className="project-list project-grid">
            {site.otherProjects.map((project) => (
              <article key={project.title} className="project-card project-card-other">
                <ProjectCover slug="asteroids" />
                <div>
                  <div className="project-title-row">
                    <h3 className="project-title">{project.title}</h3>
                    <MascotBadge
                      {...getProjectMascot("asteroids")}
                      className="project-info-badge"
                    />
                  </div>
                  <p className="project-summary">{project.summary}</p>
                  <p className="project-meta mt-3">{project.year} <span aria-hidden="true">/</span> {project.label}</p>
                  <div className="project-actions">
                    <a className="text-link" href={project.repo} target="_blank" rel="noopener noreferrer">
                      View repository <span aria-hidden="true">↗</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <p className="mt-16 font-mono text-sm text-muted">
          More code on{" "}
          <Link href={site.links.github} className="text-link">
            GitHub
          </Link>
          .
        </p>
      </Reveal>
    </div>
  );
}
