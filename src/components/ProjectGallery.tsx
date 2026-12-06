"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { getProjectScreenshots } from "@/content/project-media";

export default function ProjectGallery({ slug, title }: { slug: string; title: string }) {
  const screenshots = getProjectScreenshots(slug);
  const [activeIndex, setActiveIndex] = useState(0);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const activeScreenshot = screenshots[activeIndex];

  if (!activeScreenshot) {
    throw new Error(`No active screenshot is available for "${slug}".`);
  }

  function showNext(direction: -1 | 1) {
    setActiveIndex((current) => (current + direction + screenshots.length) % screenshots.length);
  }

  function handleViewerKeyDown(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      dialogRef.current?.close();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showNext(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      showNext(1);
    }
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
          <div className="case-gallery-caption-copy">
            <span>{activeScreenshot.label}</span>
            {activeScreenshot.detail && (
              <span className="case-gallery-detail">{activeScreenshot.detail}</span>
            )}
          </div>
          <span className="case-gallery-count">
            {String(activeIndex + 1).padStart(2, "0")} / {String(screenshots.length).padStart(2, "0")}
          </span>
        </figcaption>
        <button
          className="case-gallery-expand"
          type="button"
          aria-label={`Open full-screen screenshot: ${activeScreenshot.label}`}
          onClick={() => dialogRef.current?.showModal()}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 10V4h6M14 4h6v6M20 14v6h-6M10 20H4v-6" />
          </svg>
        </button>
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
      <dialog
        ref={dialogRef}
        className="case-lightbox"
        aria-label={`${title} screenshot viewer`}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialogRef.current?.close();
        }}
        onKeyDown={handleViewerKeyDown}
      >
        <div className="case-lightbox-header">
          <div>
            <p className="eyebrow">{title} / SCREENSHOT</p>
            <p className="case-lightbox-caption" aria-live="polite">
              <strong>{activeScreenshot.label}</strong>
              {activeScreenshot.detail && <span>{activeScreenshot.detail}</span>}
            </p>
          </div>
          <button
            className="case-lightbox-close"
            type="button"
            autoFocus
            onClick={() => dialogRef.current?.close()}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <div className="case-lightbox-viewer">
          {screenshots.length > 1 && (
            <button
              className="case-lightbox-arrow"
              type="button"
              aria-label="Show previous screenshot"
              onClick={() => showNext(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
          )}
          <div className="case-lightbox-image">
            <Image
              key={activeScreenshot.src}
              src={activeScreenshot.src}
              alt={activeScreenshot.alt}
              fill
              sizes="(max-width: 760px) calc(100vw - 120px), calc(100vw - 220px)"
              quality={90}
            />
          </div>
          {screenshots.length > 1 && (
            <button
              className="case-lightbox-arrow"
              type="button"
              aria-label="Show next screenshot"
              onClick={() => showNext(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
        <div className="case-lightbox-footer">
          <span>
            {String(activeIndex + 1).padStart(2, "0")} / {String(screenshots.length).padStart(2, "0")}
          </span>
          {screenshots.length > 1 && <span>Use ← and → to browse</span>}
        </div>
      </dialog>
    </section>
  );
}
