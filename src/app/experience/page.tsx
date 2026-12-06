import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHeading from "@/components/PageHeading";
import MascotBadge from "@/components/MascotBadge";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = {
  title: "Experience and skills",
  alternates: { canonical: "/experience" },
};

function Timeline({
  items,
}: {
  items: { when: string; role: string; org: string; summary: string }[];
}) {
  return (
    <ol className="timeline-list">
      {items.map((item) => (
        <li className="timeline-item" key={`${item.org}-${item.role}`}>
          <p className="timeline-date">{item.when}</p>
          <div>
            <h3 className="timeline-role">{item.role}, <span className="text-muted">{item.org}</span></h3>
            <p className="timeline-description">{item.summary}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ExperiencePage() {
  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <PageHeading
        eyebrow="Experience"
        title="Work, leadership and skills"
        lead="Newest first. Skills are grouped by how independently I can use them, not by rating bars."
      />

      <Reveal>
        <section aria-labelledby="work">
          <h2 id="work" className="eyebrow">Work and internships</h2>
          <Timeline items={site.work} />
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="leadership" className="content-section">
          <h2 id="leadership" className="eyebrow">Campus leadership</h2>
          <Timeline items={site.leadership} />
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="skills" className="content-section">
          <div className="experience-section-heading">
            <h2 id="skills" className="eyebrow mb-5">Skills</h2>
            <MascotBadge
              variant="robot"
              outfit="data"
              label="SKILL TREE"
              className="experience-mascot-badge"
            />
          </div>
          <div className="skill-grid">
            {site.skills.map((group) => (
              <section key={group.group} className="skill-group">
                <h3>{group.group}</h3>
                <p>{group.note}</p>
                <ul>
                  {group.items.map((skill) => <li key={skill}>{skill}</li>)}
                </ul>
              </section>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="certificates" className="content-section">
          <h2 id="certificates" className="eyebrow">Certificates</h2>
          <p className="mb-4 text-sm text-muted">
            These are participation or attendance certificates, labelled as such.
          </p>
          <ol className="timeline-list">
            {site.certificates.map((certificate) => (
              <li className="timeline-item" key={certificate.title}>
                <p className="timeline-date">{certificate.when}</p>
                <p>
                  {certificate.title}{" "}
                  <span className="font-mono text-xs text-accent">({certificate.kind})</span>
                </p>
              </li>
            ))}
          </ol>
        </section>
      </Reveal>
    </div>
  );
}
