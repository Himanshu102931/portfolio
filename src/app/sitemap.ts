import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getProjects } from "@/lib/projects";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/projects", "/about", "/experience", "/now", "/contact"];
  const cases = getProjects().map((p) => `/projects/${p.slug}`);
  return [...pages, ...cases].map((p) => ({ url: `${site.url}${p}` }));
}
