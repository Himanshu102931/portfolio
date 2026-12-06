import type { Metadata } from "next";
import { site } from "@/content/site";
import PageHeading from "@/components/PageHeading";
import ContactForm from "@/components/ContactForm";
import MascotBadge from "@/components/MascotBadge";
import BrandIcon, { type BrandIconName } from "@/components/BrandIcon";
import Reveal from "@/components/Reveal";

export const metadata: Metadata = { title: "Contact", alternates: { canonical: "/contact" } };

export default function ContactPage() {
  const socialLinks: { label: string; href: string; icon: BrandIconName }[] = [
    { label: "GitHub", href: site.links.github, icon: "github" },
    { label: "LinkedIn", href: site.links.linkedin, icon: "linkedin" },
    { label: "LeetCode", href: site.links.leetcode, icon: "leetcode" },
    { label: "Instagram", href: site.links.instagram, icon: "instagram" },
  ];

  return (
    <div className="pb-8 pt-16 sm:pt-24">
      <PageHeading
        eyebrow="Contact"
        title="Say hello"
        lead="For roles, collaborations or questions about a project. Messages are forwarded to my inbox and not stored."
      />

      <Reveal>
        <div className="contact-grid">
          <aside className="contact-aside">
            <div className="contact-aside-panel">
              <p>Or email me directly:</p>
              <a className="contact-email" href={`mailto:${site.email}`}>
                <BrandIcon name="gmail" />
                <span>{site.email}</span>
              </a>
              <ul className="contact-socials" aria-label="Social links">
                {socialLinks.map(({ label, href, icon }) => (
                  <li key={label}>
                    <a href={href} target="_blank" rel="noopener noreferrer">
                      <BrandIcon name={icon} />
                      <span>{label}</span>
                    </a>
                  </li>
                ))}
              </ul>
              <MascotBadge
                variant="robot"
                outfit="hello"
                label="MAIL BOT / READY"
                className="contact-mascot-badge"
              />
            </div>
          </aside>
          <ContactForm fallbackEmail={site.email} />
        </div>
      </Reveal>
    </div>
  );
}
