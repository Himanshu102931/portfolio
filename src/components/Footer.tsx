import { site } from "@/content/site";

export default function Footer() {
  const l = site.links;
  const items = [
    { href: l.github, label: "GitHub" },
    { href: l.linkedin, label: "LinkedIn" },
    { href: l.leetcode, label: "LeetCode" },
    { href: l.instagram, label: "Instagram" },
  ];
  return (
    <footer className="mt-24 border-t border-line">
      <div className="mx-auto flex max-w-wide flex-col gap-4 px-5 py-10 font-mono text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
        <p>
          &copy; {new Date().getFullYear()} {site.name}. Built with Next.js and MDX.
        </p>
        <ul className="flex flex-wrap gap-x-5 gap-y-1">
          {items.map((i) => (
            <li key={i.label}>
              <a href={i.href} target="_blank" rel="noopener noreferrer" className="hover:text-accent">
                {i.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
