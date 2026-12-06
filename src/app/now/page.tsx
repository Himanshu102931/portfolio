import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHeading from "@/components/PageHeading";
import MascotBadge from "@/components/MascotBadge";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Now", alternates: { canonical: "/now" } };

export default function NowPage() {
  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <PageHeading
        eyebrow="Now"
        title="What I'm working on this month"
        lead={`Last updated ${site.now.updated}.`}
      />

      <Reveal>
        <div className="status-grid">
          <section className="status-panel" aria-labelledby="building">
            <h2 id="building">Building</h2>
            <ul>{site.now.building.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="status-panel" aria-labelledby="learning">
            <div className="status-panel-heading">
              <h2 id="learning">Learning</h2>
              <MascotBadge
                variant="sprout"
                outfit="community"
                label="GROW MODE"
                className="now-mascot-badge"
              />
            </div>
            <ul>{site.now.learning.map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
          <section className="status-panel status-looking" aria-labelledby="looking">
            <h2 id="looking">Looking for</h2>
            <p>{site.now.looking}</p>
          </section>
        </div>
      </Reveal>
    </div>
  );
}
