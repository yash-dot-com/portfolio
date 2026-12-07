import { Star } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { BackLink, NotebookFooter } from "@/components/notebook";
import { PreviewLink as Link } from "@/components/preview-link";
import { ProjectConfetti } from "@/components/project-confetti";
import {
  type ProjectSlide,
  ProjectWalkthrough,
} from "@/components/project-walkthrough";
import {
  TechnologyIcons,
  type TechnologyName,
} from "@/components/technology-stack";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VideoPlayer } from "@/components/video-player";
import { YouTubeVideo } from "@/components/youtube-video";
import { projectStories, socraticaWalkthrough } from "@/lib/project-stories";
import { type Project, projects } from "@/lib/projects";

const projectLogos: Record<string, readonly TechnologyName[]> = {
  pramanik: ["TypeScript", "Next.js", "OpenAI API", "SQLite", "Drizzle", "Zod"],
  socratica: ["Tauri", "TypeScript", "React", "OpenAI API", "Tailwind CSS"],
  "crawl-io": ["Python", "AWS", "Terraform"],
  kickoff: ["Node.js", "Express", "Zod", "Drizzle", "Railway", "PostgreSQL"],
  bites: ["Express", "Zod", "TypeScript", "Redis"],
};

const hackathonMilestoneProjects = new Set(["pramanik", "qa-agent"]);

function getProjectSlides(project: Project): ProjectSlide[] {
  const isSocratica = project.slug === "socratica";
  const screenshots = isSocratica
    ? socraticaWalkthrough
    : (projectStories[project.slug] ?? []).flatMap(
        (section) => section.images ?? [],
      );
  const media: ProjectSlide[] = [
    ...(project.cover ? [project.cover] : []),
    ...project.media,
  ].map((item) =>
    item.type === "image"
      ? {
          title:
            item === project.cover ? "Project cover" : "Project screenshot",
          caption: item.caption,
          image: item.src,
          alt: item.alt,
        }
      : {
          title: item.alt,
          caption: item.caption,
          video: (
            <VideoPlayer
              src={item.src}
              poster={item.poster}
              title={item.alt}
              captionsSrc={item.captionsSrc}
            />
          ),
        },
  );
  const demos = (project.youtubeVideos ?? []).map((video) => ({
    title: isSocratica ? "Web prototype demo" : "Project demo",
    caption: isSocratica
      ? "See how a question about the volume of a sphere turns into a shared whiteboard lesson."
      : undefined,
    video: <YouTubeVideo {...video} />,
  }));
  const slides = [...screenshots, ...media, ...demos];
  if (slides.length || !project.previewImage) return slides;

  return [
    {
      title: "Project overview",
      image: project.previewImage,
      alt: `Illustration for ${project.name}`,
    },
  ];
}

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  return project
    ? {
        title: `${project.name} · Yash Sonalekar`,
        description: project.tagline,
      }
    : {};
}
export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index < 0) notFound();
  const project = projects[index];
  const next = projects[(index + 1) % projects.length];
  const isSocratica = slug === "socratica";
  const notes = projectStories[slug] ?? [];
  const logos = projectLogos[slug];
  const hasTech = project.technologies.length > 0;
  const liveAction = project.liveUrl && (
    <Button asChild variant="outline">
      <Link href={project.liveUrl} target="_blank" rel="noreferrer">
        {isSocratica ? "Live" : "Visit live project"}
      </Link>
    </Button>
  );
  const repoAction = project.repoUrl && (
    <Button asChild variant="ghost">
      <Link href={project.repoUrl} target="_blank" rel="noreferrer">
        <Star size={15} aria-hidden="true" /> GitHub
      </Link>
    </Button>
  );
  const hasActions = Boolean(liveAction || repoAction);
  const [firstSlide, ...otherSlides] = getProjectSlides(project);

  return (
    <main className="notebook-page notebook-width project-notebook">
      <header className="notebook-page-heading">
        <div className="detail-toolbar">
          <BackLink href="/#projects" label="Back to projects" />
        </div>
        <div className="project-heading-row">
          <h1>
            {project.icon && (
              <Image
                className="project-heading-icon"
                src={project.icon}
                alt=""
                width={32}
                height={32}
                unoptimized
              />
            )}
            {project.name}
          </h1>
          <span className="project-heading-rule" aria-hidden="true" />
          <div className="project-tags">
            {(project.tags ?? [project.category]).map((tag) => (
              <Badge key={tag} variant="secondary">
                {tag}
              </Badge>
            ))}
          </div>
        </div>
        <p className="project-intro-copy">{project.description}</p>
        {hackathonMilestoneProjects.has(slug) && <ProjectConfetti key={slug} />}
      </header>
      {firstSlide && (
        <ProjectWalkthrough key={slug} slides={[firstSlide, ...otherSlides]} />
      )}
      {(hasTech || hasActions) && (
        <div className="project-meta">
          {hasTech && (
            <div className="project-tech-logos">
              <span>Built with</span>
              {logos ? (
                <TechnologyIcons names={logos} />
              ) : (
                <span>{project.technologies.join(" · ")}</span>
              )}
            </div>
          )}
          {hasActions && (
            <div className="detail-actions">
              {isSocratica ? (
                <>
                  {repoAction}
                  {liveAction}
                </>
              ) : (
                <>
                  {liveAction}
                  {repoAction}
                </>
              )}
            </div>
          )}
        </div>
      )}
      {notes.length > 0 && (
        <details className="project-build-notes">
          <summary>Build notes</summary>
          {notes.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              <ul className="digest-points">
                {section.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </section>
          ))}
          {logos && logos.length < project.technologies.length && (
            <section>
              <h2>Full stack</h2>
              <p>{project.technologies.join(" · ")}</p>
            </section>
          )}
        </details>
      )}
      <Link className="next-notebook" href={`/projects/${next.slug}`}>
        <span>next project</span>
        <strong>{next.name}</strong>
      </Link>
      <NotebookFooter />
    </main>
  );
}
