import Link from "next/link";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";
import HeroPortrait from "@/components/HeroPortrait";
import FeaturedWorkExplorer from "@/components/FeaturedWorkExplorer";
import CraftExperiment from "@/components/CraftExperiment";
import Reveal from "@/components/Reveal";

export default function Home() {
  const projects = getProjects();
  const [headline, continuation] = site.hero.line.split(", and ");

  return (
    <>
      <Reveal>
        <section className="hero-grid" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">{site.name} / SOFTWARE + SYSTEMS</p>
            <h1 id="hero-title" className="display-title mt-5">
              <span className="hero-title-lead">{headline},</span>
              <span className="hero-title-accent">and {continuation}</span>
            </h1>
            <p className="hero-intro">{site.hero.intro}</p>
            <div className="hero-actions">
              <Link href="/projects" className="button-primary">
                Explore projects <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/contact" className="button-secondary">
                Get in touch <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <p className="hero-scroll-cue"><span aria-hidden="true">↓</span> Scroll to explore</p>
          </div>
          <HeroPortrait />
        </section>
      </Reveal>

      <Reveal>
        <section className="home-section section-rule" aria-labelledby="featured-projects">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 / Selected work</p>
              <h2 id="featured-projects" className="editorial-title">Built, tested, and learned from.</h2>
            </div>
            <Link href="/projects" className="text-link">
              All projects <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <FeaturedWorkExplorer projects={projects} />
        </section>
      </Reveal>

      <Reveal>
        <CraftExperiment />
      </Reveal>

      <Reveal>
        <section className="home-section section-rule" aria-labelledby="about-preview">
          <div className="intro-grid">
            <div>
              <p className="eyebrow">03 / About</p>
              <h2 id="about-preview" className="editorial-title mt-3 text-3xl">A little context.</h2>
            </div>
            <div>
              <p className="intro-quote">{site.shortBio}</p>
              <Link href="/about" className="text-link mt-5">
                More about me <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-section section-rule" aria-labelledby="experience-preview">
          <div className="section-heading">
            <div>
              <p className="eyebrow">04 / Experience</p>
              <h2 id="experience-preview" className="editorial-title">People, projects, and practice.</h2>
            </div>
            <Link href="/experience" className="text-link">
              Full experience <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <ol className="timeline-list">
            {site.work.slice(0, 3).map((item) => (
              <li className="timeline-item" key={`${item.org}-${item.role}`}>
                <p className="timeline-date">{item.when}</p>
                <div>
                  <h3 className="timeline-role">{item.role}, <span className="text-muted">{item.org}</span></h3>
                  <p className="timeline-description">{item.summary}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>

      <Reveal>
        <section className="home-section section-rule" aria-labelledby="now-preview">
          <div className="now-preview">
            <div>
              <p className="eyebrow">05 / Now</p>
              <h2 id="now-preview" className="editorial-title mt-3 text-3xl">In progress.</h2>
              <p className="mt-3 text-sm text-muted">Last updated {site.now.updated}.</p>
            </div>
            <div>
              <p>{site.now.building[0]}</p>
              <p className="text-muted">{site.now.learning[0]}</p>
              <Link href="/now" className="text-link mt-4">
                More on what I&apos;m doing <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>
        </section>
      </Reveal>
    </>
  );
}
