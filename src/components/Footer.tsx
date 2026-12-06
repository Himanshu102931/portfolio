import Link from "next/link";
import Image from "next/image";
import { site } from "@/content/site";

export default function Footer() {
  const links = [
    { href: site.links.github, label: "GitHub" },
    { href: site.links.linkedin, label: "LinkedIn" },
    { href: site.links.leetcode, label: "LeetCode" },
    { href: site.links.instagram, label: "Instagram" },
  ];

  return (
    <footer className="site-footer">
      <div className="page-width">
        <div className="footer-main">
          <div>
            <p className="eyebrow">Contact</p>
            <h2 className="editorial-title mt-3">Say hello.</h2>
          </div>
          <Link href="/contact" className="button-primary">
            Get in touch <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="footer-bottom">
          <p>
            <Image
              className="footer-avatar"
              src="/images/portrait-avatar.webp"
              alt=""
              width={28}
              height={28}
            />
            &copy; {new Date().getFullYear()} {site.name}. Built with Next.js and MDX.
          </p>
          <ul className="footer-socials" aria-label="Social links">
            {links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
