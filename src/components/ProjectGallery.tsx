"use client";

import Image from "next/image";
import { useState } from "react";
import { getProjectScreenshots } from "@/content/project-media";

export default function ProjectGallery({ slug, title }: { slug: string; title: string }) {
  const screenshots = getProjectScreenshots(slug);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeScreenshot = screenshots[activeIndex];

  if (!activeScreenshot) {
    throw new Error(`No active screenshot is available for "${slug}".`);
  }

  function showNext(direction: -1 | 1) {
    setActiveIndex((current) => (current + direction + screenshots.length) % screenshots.length);
  }

  return (
    <section className="case-gallery" aria-label={`${title} screenshots`}>
      <figure className="case-gallery-stage">
        <Image
          key={activeScreenshot.src}
          src={activeScreenshot.src}
          alt={activeScreenshot.alt}
          fill
          priority
          sizes="(max-width: 760px) 100vw, 1100px"
        />
        <figcaption aria-live="polite">
          <span>{activeScreenshot.label}</span>
          <span>{String(activeIndex + 1).padStart(2, "0")} / {String(screenshots.length).padStart(2, "0")}</span>
        </figcaption>
        {screenshots.length > 1 && (
          <div className="case-gallery-arrows">
            <button type="button" onClick={() => showNext(-1)} aria-label="Show previous screenshot">
              <span aria-hidden="true">←</span>
            </button>
            <button type="button" onClick={() => showNext(1)} aria-label="Show next screenshot">
              <span aria-hidden="true">→</span>
            </button>
          </div>
        )}
      </figure>
      {screenshots.length > 1 && (
        <div className="case-gallery-thumbnails" role="group" aria-label="Choose a project screenshot">
          {screenshots.map((screenshot, index) => (
            <button
              className="case-gallery-thumbnail"
              type="button"
              key={screenshot.src}
              aria-pressed={index === activeIndex}
              aria-label={`Show screenshot: ${screenshot.label}`}
              onClick={() => setActiveIndex(index)}
            >
              <span className="case-gallery-thumbnail-image">
                <Image src={screenshot.src} alt="" fill sizes="(max-width: 600px) 40vw, 240px" />
              </span>
              <span className="case-gallery-thumbnail-label">{screenshot.label}</span>
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
