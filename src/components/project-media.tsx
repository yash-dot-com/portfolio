"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { ScrollEdges } from "@/components/scroll-edges";
import { useGalleryScroll } from "@/components/use-gallery-scroll";
import type { ProjectMedia as Media } from "@/lib/projects";

export function ProjectMedia({ media }: { media: Media[] }) {
  const track = useRef<HTMLDivElement>(null);
  const scrollTo = useGalleryScroll(track);
  const [current, setCurrent] = useState(0);
  if (!media.length) return null;

  function goTo(index: number) {
    const element = track.current;
    const item = element?.children[index];
    if (element && item instanceof HTMLElement) {
      scrollTo(item.offsetLeft);
    }
  }

  return (
    <section
      className="project-media"
      aria-label="Project screenshots and videos"
    >
      <div className="media-heading">
        <h2>A closer look</h2>
        <span aria-live="polite">
          {current + 1} / {media.length}
        </span>
      </div>
      <div className="gallery-shell">
        {/* biome-ignore lint/a11y/useSemanticElements: This focusable scroll region supports arrow-key navigation. */}
        <div
          className="detail-media-track"
          ref={track}
          role="region"
          aria-label="Project media gallery"
          // biome-ignore lint/a11y/noNoninteractiveTabindex: Arrow keys scroll this keyboard-focusable gallery.
          tabIndex={0}
          onKeyDown={(event) => {
            if (event.target !== event.currentTarget) return;
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              goTo(
                Math.max(
                  0,
                  Math.min(
                    media.length - 1,
                    current + (event.key === "ArrowRight" ? 1 : -1),
                  ),
                ),
              );
            }
          }}
          onScroll={() => {
            const element = track.current;
            if (!element) return;
            const width =
              element.children[0]?.getBoundingClientRect().width || 1;
            setCurrent(
              Math.min(
                media.length - 1,
                Math.round(element.scrollLeft / (width + 12)),
              ),
            );
          }}
        >
          {media.map((item) => (
            <figure key={item.src}>
              {item.type === "video" ? (
                // biome-ignore lint/a11y/useMediaCaption: The optional caption track is rendered when supplied in project data.
                <video
                  controls
                  playsInline
                  preload="metadata"
                  poster={item.poster}
                  aria-label={item.alt}
                >
                  <source src={item.src} />
                  {item.captionsSrc && (
                    <track
                      kind="captions"
                      src={item.captionsSrc}
                      srcLang="en"
                      label="English"
                    />
                  )}
                  Your browser does not support embedded video.{" "}
                  <a href={item.src}>Open video</a>.
                </video>
              ) : (
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={1600}
                  height={1000}
                  sizes="(max-width: 900px) 100vw, 900px"
                  unoptimized
                />
              )}
              {item.caption && <figcaption>{item.caption}</figcaption>}
            </figure>
          ))}
        </div>
        <ScrollEdges axis="horizontal" target={track} />
      </div>
      {media.length > 1 && (
        <div className="gallery-controls media-controls">
          <button
            type="button"
            aria-label="Previous project media"
            disabled={current === 0}
            onClick={() => goTo(current - 1)}
          >
            <ArrowLeft size={16} />
          </button>
          <button
            type="button"
            aria-label="Next project media"
            disabled={current === media.length - 1}
            onClick={() => goTo(current + 1)}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      )}
    </section>
  );
}
