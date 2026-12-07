import Image from "next/image";
import { GithubProfileLink } from "@/components/contact-links";
import { PreviewLink as Link } from "@/components/preview-link";
import { PreviewLinkGroup } from "@/components/preview-link-group";
import { getPreviewThumbnails } from "@/lib/link-previews";
import { projects } from "@/lib/projects";

const selectedProjects = projects.filter(
  (project) => !["kickoff", "bites", "kraby"].includes(project.slug),
);
const projectThumbnails = getPreviewThumbnails(
  selectedProjects.map((project) => `/projects/${project.slug}`),
);

export function SelectedProjects() {
  return (
    <section
      className="index-section"
      id="projects"
      aria-labelledby="project-heading"
    >
      <header className="projects-header">
        <h2 id="project-heading">projects</h2>
        <GithubProfileLink />
      </header>
      <PreviewLinkGroup className="work-rows" thumbnails={projectThumbnails}>
        {selectedProjects.map((project) => (
          <Link
            className="work-row"
            href={`/projects/${project.slug}`}
            key={project.slug}
          >
            {project.icon ? (
              <Image
                className="project-mark project-mark-image"
                src={project.icon}
                alt=""
                width={21}
                height={21}
              />
            ) : (
              <span className="project-mark" aria-hidden="true">
                {project.name[0]}
              </span>
            )}
            <span className="work-name">{project.name}</span>
            <span className="row-rule" aria-hidden="true" />
            <span className="work-kind">{project.category}</span>
          </Link>
        ))}
      </PreviewLinkGroup>
    </section>
  );
}
