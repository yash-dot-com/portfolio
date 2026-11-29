import { ArrowLeft, Star } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotebookFooter } from "@/components/notebook";
import { PreviewLink as Link } from "@/components/preview-link";
import { ProjectCover } from "@/components/project-cover";
import { ProjectMedia } from "@/components/project-media";
import { ProjectScreenshots } from "@/components/project-screenshots";
import { Button } from "@/components/ui/button";
import { YouTubeVideo } from "@/components/youtube-video";
import { projectHighlights, projectStories } from "@/lib/project-stories";
import { projects } from "@/lib/projects";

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
  const stories = (projectStories[slug] ?? []).map((section) => (
    <section key={section.title} className="detail-section">
      <h2>{section.title}</h2>
      <ul className="digest-points">
        {section.points.map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {section.images && <ProjectScreenshots images={section.images} />}
    </section>
  ));
  return (
    <main className="notebook-page notebook-width project-notebook">
      <Button asChild variant="outline" size="sm" className="project-back">
        <Link href="/work">
          <ArrowLeft aria-hidden="true" />
          Back to work
        </Link>
      </Button>
      <header className="notebook-page-heading">
        <p className="detail-category">{project.category}</p>
        <h1>{project.name}</h1>
        <p>{project.tagline}</p>
      </header>
      <div className="detail-actions">
        {project.liveUrl && (
          <Button asChild variant="outline">
            <Link href={project.liveUrl} target="_blank" rel="noreferrer">
              {isSocratica ? "Visit web prototype" : "Visit live project"}
            </Link>
          </Button>
        )}
        {project.repoUrl && (
          <Button asChild variant="ghost">
            <Link href={project.repoUrl} target="_blank" rel="noreferrer">
              <Star size={15} aria-hidden="true" />{" "}
              {isSocratica ? "Prototype on GitHub" : "GitHub"}
            </Link>
          </Button>
        )}
      </div>
      <ul className="detail-highlights digest-points">
        {(projectHighlights[slug] ?? [project.description]).map((point) => (
          <li key={point}>{point}</li>
        ))}
      </ul>
      {isSocratica ? stories[0] : null}
      {project.youtubeVideos?.map((video) => (
        <YouTubeVideo key={video.id} {...video} />
      ))}
      {project.cover && (
        <div className="notebook-cover">
          <ProjectCover project={project} />
        </div>
      )}
      {isSocratica ? stories.slice(1) : stories}
      {project.technologies.length > 0 && (
        <section className="detail-section">
          <h2>Built with</h2>
          <ul className="stack-list">
            {project.technologies.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      )}
      <ProjectMedia media={project.media} />
      <Link className="next-notebook" href={`/projects/${next.slug}`}>
        <span>next project</span>
        <strong>{next.name}</strong>
      </Link>
      <NotebookFooter />
    </main>
  );
}
