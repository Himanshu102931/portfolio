import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHeading from "@/components/PageHeading";

export const metadata: Metadata = { title: "Now" };

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="mt-10">
      <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">{title}</h2>
      <ul className="list-disc space-y-2 pl-5 text-lg">
        {items.map((i) => (
          <li key={i}>{i}</li>
        ))}
      </ul>
    </section>
  );
}

export default function NowPage() {
  return (
    <div className="max-w-read">
      <PageHeading eyebrow="Now" title="What I'm working on this month" lead={`Last updated ${site.now.updated}.`} />
      <List title="Building" items={site.now.building} />
      <List title="Learning" items={site.now.learning} />
      <section className="mt-10">
        <h2 className="mb-3 font-mono text-xs uppercase tracking-widest text-muted">Looking for</h2>
        <p className="text-lg">{site.now.looking}</p>
      </section>
    </div>
  );
}
