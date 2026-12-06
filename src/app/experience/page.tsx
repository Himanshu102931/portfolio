import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHeading from "@/components/PageHeading";

export const metadata: Metadata = { title: "Experience and skills" };

function Timeline({ items }: { items: { when: string; role: string; org: string; summary: string }[] }) {
  return (
    <ol className="divide-y divide-line">
      {items.map((w) => (
        <li key={w.org + w.role} className="grid gap-1 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6">
          <p className="font-mono text-xs text-muted sm:pt-1">{w.when}</p>
          <div>
            <p className="font-serif text-xl">
              {w.role}, <span className="text-muted">{w.org}</span>
            </p>
            <p className="mt-1 text-muted">{w.summary}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function ExperiencePage() {
  return (
    <div className="max-w-read">
      <PageHeading
        eyebrow="Experience"
        title="Work, leadership and skills"
        lead="Newest first. Skills are grouped by how independently I can use them, not by rating bars."
      />

      <section aria-labelledby="work">
        <h2 id="work" className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
          Work and internships
        </h2>
        <Timeline items={site.work} />
      </section>

      <section aria-labelledby="lead" className="mt-16">
        <h2 id="lead" className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
          Campus leadership
        </h2>
        <Timeline items={site.leadership} />
      </section>

      <section aria-labelledby="skills" className="mt-16">
        <h2 id="skills" className="mb-6 font-mono text-xs uppercase tracking-widest text-muted">
          Skills
        </h2>
        <div className="space-y-8">
          {site.skills.map((g) => (
            <div key={g.group}>
              <h3 className="font-serif text-xl">{g.group}</h3>
              <p className="text-sm text-muted">{g.note}</p>
              <ul className="mt-3 list-disc space-y-1 pl-5">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="certs" className="mt-16">
        <h2 id="certs" className="mb-2 font-mono text-xs uppercase tracking-widest text-muted">
          Certificates
        </h2>
        <p className="mb-2 text-sm text-muted">
          These are participation or attendance certificates, labelled as such.
        </p>
        <ul className="divide-y divide-line">
          {site.certificates.map((c) => (
            <li key={c.title} className="flex flex-col gap-1 py-4 sm:flex-row sm:gap-6">
              <span className="w-28 shrink-0 font-mono text-xs text-muted">{c.when}</span>
              <span>
                {c.title} <span className="font-mono text-xs text-accent">({c.kind})</span>
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
