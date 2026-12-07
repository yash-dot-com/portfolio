"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PageLink as Link } from "@/components/page-link";
import { ProjectCover } from "@/components/project-cover";
import { ScrollEdges } from "@/components/scroll-edges";
import { useGalleryScroll } from "@/components/use-gallery-scroll";
import { projects } from "@/lib/projects";

export function ProjectGallery() {
  const gallery = useRef<HTMLDivElement>(null);
  const scrollTo = useGalleryScroll(gallery);
  const [current, setCurrent] = useState(0);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 700px)");
    const update = () => {
      setMobile(query.matches);
      setCurrent(0);
      if (gallery.current) gallery.current.scrollLeft = 0;
    };
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  function goTo(index: number) {
    const item = gallery.current?.children[index];
    if (item instanceof HTMLElement && gallery.current) {
      scrollTo(
        item.offsetLeft -
          gallery.current.offsetLeft -
          parseFloat(getComputedStyle(gallery.current).paddingLeft),
      );
    }
  }

  return (
    <>
      <div className="gallery-heading page-width">
        <h1>Some things I&apos;ve built.</h1>
        <span className="subtle">Recreational projects & experiments</span>
      </div>
      <div className="gallery-shell">
        {/* biome-ignore lint/a11y/useSemanticElements: This focusable scroll region supports arrow-key navigation. */}
        <div
          className="project-gallery"
          ref={gallery}
          role="region"
          aria-label={mobile ? "Projects list" : "Projects gallery"}
          tabIndex={mobile ? undefined : 0}
          onKeyDown={(event) => {
            if (mobile || event.target !== event.currentTarget) return;
            if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
              event.preventDefault();
              goTo(
                Math.max(
                  0,
                  Math.min(
                    projects.length - 1,
                    current + (event.key === "ArrowRight" ? 1 : -1),
                  ),
                ),
              );
            }
          }}
          onScroll={() => {
            const element = gallery.current;
            if (!element) return;
            const width =
              element.children[0]?.getBoundingClientRect().width || 1;
            const gap = parseFloat(getComputedStyle(element).columnGap) || 0;
            setCurrent(
              Math.min(
                projects.length - 1,
                Math.round(element.scrollLeft / (width + gap)),
              ),
            );
          }}
        >
          {projects.map((project, index) => (
            <article className="gallery-project" key={project.slug}>
              <Link
                className="project-cover-link"
                href={`/projects/${project.slug}`}
                aria-label={`View ${project.name} project`}
              >
                <ProjectCover project={project} />
                <span className="view-project">
                  view project <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
              <div className="project-caption">
                <Link href={`/projects/${project.slug}`}>{project.name}</Link>
                <span className="project-category">{project.category}</span>
                <span className="project-index">0{index + 1}</span>
                <p>{project.tagline}</p>
              </div>
            </article>
          ))}
        </div>
        <ScrollEdges axis="horizontal" target={gallery} />
      </div>
      <div className="gallery-bottom page-width">
        <a
          className="text-link subtle"
          href="https://github.com/yash-dot-com"
          target="_blank"
          rel="noopener noreferrer"
        >
          more on github <ArrowUpRight size={14} aria-hidden="true" />
        </a>
        <div className="gallery-controls">
          <span className="subtle" aria-live="polite">
            0{current + 1} / 0{projects.length}
          </span>
          <button
            type="button"
            onClick={() => goTo(current - 1)}
            disabled={current === 0}
            aria-label="Previous project"
          >
            <ArrowLeft size={18} />
          </button>
          <button
            type="button"
            onClick={() => goTo(current + 1)}
            disabled={current === projects.length - 1}
            aria-label="Next project"
          >
            <ArrowRight size={18} />
          </button>
        </div>
      </div>
    </>
  );
}
