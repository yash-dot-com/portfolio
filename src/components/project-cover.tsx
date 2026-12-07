"use client";

import Image from "next/image";
import { VideoPlayer } from "@/components/video-player";
import type { Project } from "@/lib/projects";

export function ProjectCover({ project }: { project: Project }) {
  if (project.cover?.type === "image") {
    return (
      <div className={`project-cover media-cover cover-image-${project.slug}`}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes="(max-width: 700px) 90vw, 78vw"
          unoptimized
        />
        <div className="image-cover-label" aria-hidden="true">
          <span>{project.category}</span>
          <strong>{project.name}</strong>
        </div>
      </div>
    );
  }

  if (project.cover?.type === "video") {
    return (
      <div className="project-cover media-cover">
        <VideoPlayer
          src={project.cover.src}
          poster={project.cover.poster}
          title={project.cover.alt}
          captionsSrc={project.cover.captionsSrc}
        />
      </div>
    );
  }

  return (
    <div
      className={`project-cover cover-${project.slug}`}
      role="img"
      aria-label={`${project.name} typographic project cover`}
    >
      <div className="cover-grain" />
      <div className="cover-topline">
        <span>{project.name.toLowerCase()}</span>
        <span>↗</span>
      </div>
      <div className="cover-art" aria-hidden="true">
        {project.slug === "kickoff" && (
          <pre>
            {
              "    ┌──┐\n    │ /│\n    │/ │\n ┌──┤  ├──┐\n │ /│  │/ │\n └──┤  ├──┘\n    └──┘\n     ::\n     .."
            }
          </pre>
        )}
        {project.slug === "bites" && (
          <pre>
            {
              "┌────────────────┐\n│  { key: value } │\n├────────────────┤\n│  { key: value } │\n├────────────────┤\n│  { key: value } │\n└────────────────┘"
            }
          </pre>
        )}
        {project.slug === "kraby" && (
          <div className="cron-art">
            <span>0 10 * * *</span>
            <span>every day, at 10:00</span>
          </div>
        )}
      </div>
      <div className="cover-title">
        <span>{project.category}</span>
        <strong>{project.name}</strong>
      </div>
      <span className="cover-corner" aria-hidden="true">
        +
      </span>
    </div>
  );
}
