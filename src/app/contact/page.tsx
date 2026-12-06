import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHeading from "@/components/PageHeading";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact" };

export default function ContactPage() {
  const l = site.links;
  return (
    <div className="max-w-read">
      <PageHeading
        eyebrow="Contact"
        title="Say hello"
        lead="For roles, collaborations or questions about a project. Messages are forwarded to my inbox and not stored."
      />

      <ContactForm fallbackEmail={site.email} />

      <section className="mt-16 border-t border-line pt-8">
        <p>
          Or email{" "}
          <a href={`mailto:${site.email}`} className="text-accent underline underline-offset-4">
            {site.email}
          </a>
          .
        </p>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-mono text-sm">
          {[
            ["GitHub", l.github],
            ["LinkedIn", l.linkedin],
            ["LeetCode", l.leetcode],
            ["Instagram", l.instagram],
          ].map(([label, href]) => (
            <li key={label}>
              <a href={href} target="_blank" rel="noopener noreferrer" className="text-muted hover:text-accent">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
