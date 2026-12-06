import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHeading from "@/components/PageHeading";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const socialLinks = [
    ["GitHub", site.links.github],
    ["LinkedIn", site.links.linkedin],
    ["LeetCode", site.links.leetcode],
    ["Instagram", site.links.instagram],
  ];

  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <PageHeading
        eyebrow="Contact"
        title="Say hello"
        lead="For roles, collaborations or questions about a project. Messages are forwarded to my inbox and not stored."
      />

      <div className="contact-grid">
        <aside className="contact-aside">
          <p>
            Or email{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>.
          </p>
          <ul className="footer-socials mt-5" aria-label="Social links">
            {socialLinks.map(([label, href]) => (
              <li key={label}>
                <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
              </li>
            ))}
          </ul>
        </aside>
        <ContactForm fallbackEmail={site.email} />
      </div>
    </div>
  );
}
