import type { Metadata } from "next";
import Image from "next/image";
import { site } from "@/content/site";
import MascotBadge from "@/components/MascotBadge";
import PageHeading from "@/components/PageHeading";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "About", alternates: { canonical: "/about" } };

export default function AboutPage() {
  const leadership = [...site.leadership, site.work[0]];

  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <PageHeading eyebrow="About" title="A student who likes shipping small, useful things" />

      <Reveal>
        <div className="about-feature">
          <div className="editorial-copy">
            {site.aboutParagraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          </div>
          <figure className="about-portrait">
            <Image
              src="/images/portrait-formal.webp"
              alt="Himanshu Gupta, computer science and AI/ML student."
              fill
              sizes="(max-width: 760px) 90vw, 360px"
            />
            <MascotBadge
              variant="cat"
              outfit="community"
              label="CAMPUS CREW"
              className="about-mascot-badge"
            />
            <figcaption>
              <span>HIMANSHU GUPTA</span>
              <span>B.TECH · CSE / AI·ML</span>
            </figcaption>
          </figure>
        </div>
      </Reveal>

      <Reveal>
        <section aria-labelledby="education" className="content-section">
          <h2 id="education" className="eyebrow">Education</h2>
          <div>
            {site.education.map((item) => (
              <article key={item.what} className="education-card">
                <div>
                  <h3 className="text-lg">{item.what}</h3>
                  <p className="mt-1 text-muted">{item.where}</p>
                </div>
                <p>{item.when}</p>
              </article>
            ))}
          </div>
        </section>
      </Reveal>

      <Reveal>
        <section aria-labelledby="leadership" className="content-section">
          <h2 id="leadership" className="eyebrow">Leadership and campus work</h2>
          <ol className="timeline-list">
            {leadership.map((item) => (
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
    </div>
  );
}
