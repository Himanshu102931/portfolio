import Image from "next/image";
import { getProjectScreenshots } from "@/content/project-media";

export default function ProjectCover({
  slug,
  sizes = "(max-width: 760px) 100vw, (max-width: 1100px) 46vw, 540px",
}: {
  slug: string;
  sizes?: string;
}) {
  const screenshots = getProjectScreenshots(slug);
  const cover = screenshots[0];

  if (!cover) {
    throw new Error(`No cover screenshot is configured for "${slug}".`);
  }

  return (
    <figure className="project-cover">
      <Image
        src={cover.src}
        alt={cover.alt}
        fill
        sizes={sizes}
        quality={90}
      />
      <figcaption className="project-cover-caption">
        <span>{cover.label}</span>
        <span>{String(screenshots.length).padStart(2, "0")} captures</span>
      </figcaption>
    </figure>
  );
}
