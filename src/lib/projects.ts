import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectMeta = {
  slug: string;
  title: string;
  year: string;
  label: string; // honest one-line label, e.g. "Group research project"
  summary: string;
  stack: string; // one plain sentence, no badge walls
  repo: string;
  demo?: string; // leave empty until a live demo is confirmed
  order: number;
};

const dir = path.join(process.cwd(), "content", "projects");

function parse(file: string) {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { data, content } = matter(raw);
  const meta: ProjectMeta = {
    slug: file.replace(/\.mdx$/, ""),
    title: String(data.title),
    year: String(data.year),
    label: String(data.label),
    summary: String(data.summary),
    stack: String(data.stack),
    repo: String(data.repo),
    demo: data.demo ? String(data.demo) : undefined,
    order: Number(data.order ?? 99),
  };
  return { meta, content };
}

export function getProjects(): ProjectMeta[] {
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => parse(f).meta)
    .sort((a, b) => a.order - b.order);
}

export function getProject(slug: string) {
  const file = `${slug}.mdx`;
  if (!fs.existsSync(path.join(dir, file))) return null;
  return parse(file);
}
