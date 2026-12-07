import Image from "next/image";
import { BlogPostList } from "@/components/blog-post-list";
import { ContactLinks } from "@/components/contact-links";
import { MilestonePreview } from "@/components/milestone-preview";
import { NotebookFooter } from "@/components/notebook";
import { PreviewLink as Link } from "@/components/preview-link";
import { PreviewLinkGroup } from "@/components/preview-link-group";
import { SelectedProjects } from "@/components/selected-projects";
import { TechnologyIcons } from "@/components/technology-stack";
import { GithubGraph } from "@/components/unlumen-ui/github-graph";
import { Wins } from "@/components/wins";
import { recent } from "@/lib/recent";
import socraticaIcon from "../../public/projects/socratica/icon-small.webp";

export default function HomePage() {
  return (
    <main className="notebook-home notebook-width">
      <section className="index-section" aria-labelledby="about-heading">
        <header className="about-header">
          <h1 id="about-heading">about</h1>
          <ContactLinks />
        </header>
        <p className="about-bio">
          <strong>I’m Yash,</strong> an IT student (class of 2028) minoring in
          generative AI. I build backends with{" "}
          <TechnologyIcons names={["Go"]} />, experiment with{" "}
          <TechnologyIcons names={["Rust"]} />, and deploy with{" "}
          <TechnologyIcons names={["Docker", "Kubernetes"]} />. I’m designing
          and building{" "}
          <Link href="/projects/socratica" className="about-project-link">
            <Image
              src={socraticaIcon}
              alt=""
              width={18}
              height={18}
              loading="eager"
              unoptimized
            />
            Socratica
          </Link>
          , an AI tutor that draws as it teaches. I’m also into open source and
          software supply chain security, from builds and CI to releases. Open
          to summer 2027 internships.
        </p>
      </section>
      <section
        className="index-section home-github"
        aria-label="GitHub contributions"
      >
        <GithubGraph
          account="yash-dot-com"
          months={12}
          cellSize={14}
          cellGap={3}
          cellRadius={0}
          showAccount={false}
          ambientEffect="none"
        />
      </section>
      <section
        className="home-recent"
        id="recent"
        aria-labelledby="recent-heading"
      >
        <header>
          <h2 id="recent-heading">recent</h2>
        </header>
        <PreviewLinkGroup className="recent-list compact-recents">
          {recent.map((item) => (
            <Link
              href={
                item.href.startsWith("/blogs/")
                  ? { pathname: item.href, query: { from: "recent" } }
                  : item.href
              }
              key={item.previewKey ?? item.href}
              previewKey={item.previewKey}
              className="recent-entry"
              target={item.href.startsWith("https://") ? "_blank" : undefined}
              rel={item.href.startsWith("https://") ? "noreferrer" : undefined}
            >
              <strong>{item.title}</strong>
              <span className="row-rule" aria-hidden="true" />
              <span className="recent-kind">{item.kind}</span>
            </Link>
          ))}
        </PreviewLinkGroup>
      </section>
      <SelectedProjects />
      <Wins />
      <section
        className="index-section"
        id="blog"
        aria-labelledby="blog-heading"
      >
        <h2 id="blog-heading">journal</h2>
        <BlogPostList fromHome />
      </section>
      <section
        className="index-section"
        id="community"
        aria-labelledby="experience-heading"
      >
        <h2 id="experience-heading">experience</h2>
        <PreviewLinkGroup className="milestone-list">
          <MilestonePreview
            title="Forward Deployed Engineer · Incoming"
            badge="Sravas"
            description="At Sravas, a stealth startup, I’ll build an end-to-end image-to-3D system, including the deep learning pipeline, model deployment, and inference."
          />
          <MilestonePreview
            title="Software Developer"
            badge="Freelance"
            description="Supported live online events with 1,000–5,000 concurrent participants."
          />
          <MilestonePreview
            title="Web & Cloud Head"
            badge="GDG PCCOE"
            description="I lead web initiatives, workshops, and event planning."
          />
          <MilestonePreview
            title="Spectrum 24 Event Lead"
            badge="PCCOE"
            description="I helped plan and run events with up to 150 registrations."
          />
        </PreviewLinkGroup>
      </section>
      <section
        className="index-section"
        id="learning"
        aria-labelledby="learning-heading"
      >
        <h2 id="learning-heading">currently learning</h2>
        <ul className="digest-points">
          <li>Testing and benchmarking LLMs and AI agents</li>
          <li>
            Securing the software supply chain across source code, CI pipelines,
            builds, artifacts, and releases
          </li>
          <li>Building backends and systems in Rust</li>
          <li>Designing software systems</li>
        </ul>
      </section>
      <NotebookFooter />
    </main>
  );
}
