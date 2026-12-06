import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHeading from "@/components/PageHeading";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <div className="max-w-read">
      <PageHeading eyebrow="About" title="A student who likes shipping small, useful things" />

      <div className="space-y-5 text-lg">
        {site.aboutParagraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>

      <section aria-labelledby="edu" className="mt-16">
        <h2 id="edu" className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
          Education
        </h2>
        <ul className="divide-y divide-line">
          {site.education.map((e) => (
            <li key={e.what} className="py-4">
              <p>{e.what}</p>
              <p className="text-muted">{e.where}</p>
              <p className="font-mono text-xs text-muted">{e.when}</p>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="lead" className="mt-16">
        <h2 id="lead" className="mb-4 font-mono text-xs uppercase tracking-widest text-muted">
          Leadership and campus work
        </h2>
        <ul className="divide-y divide-line">
          {[...site.leadership, site.work[0]].map((l) => (
            <li key={l.org} className="py-4">
              <p>
                {l.role}, <span className="text-muted">{l.org}</span>
              </p>
              <p className="font-mono text-xs text-muted">{l.when}</p>
              <p className="mt-1 text-muted">{l.summary}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
