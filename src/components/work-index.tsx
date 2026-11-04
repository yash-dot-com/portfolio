import { NotebookFooter } from "@/components/notebook";
import { PreviewLink as Link } from "@/components/preview-link";
import { Badge } from "@/components/ui/badge";
import { projects } from "@/lib/projects";

const wins = [
  {
    name: "OpenAI DevDay Community Hackathon, Pune",
    detail: "Pramanik · autonomous voice agents",
    result: "3rd place",
    post: "https://lnkd.in/p/d_7n_Xeh",
  },
  {
    name: "FlytBase · Tireless Hand Challenge",
    detail: "Autonomous end-to-end QA agent",
    result: "Top 5",
    post: "https://lnkd.in/p/d9mDw3Zn",
  },
  { name: "Neurathon 2025", detail: "INNS · PCCoE, Pune", result: "Runner-up" },
];
export function WorkIndex() {
  return (
    <main className="notebook-page work-width">
      <header className="notebook-page-heading">
        <h1>work</h1>
        <p>Backends first. AI systems and infrastructure alongside.</p>
      </header>
      <section className="index-section" aria-labelledby="project-heading">
        <h2 id="project-heading">selected projects</h2>
        <div className="work-rows">
          {projects
            .filter(
              (project) =>
                !["kickoff", "bites", "kraby"].includes(project.slug),
            )
            .map((project) => (
              <Link
                className="work-row"
                href={`/projects/${project.slug}`}
                key={project.slug}
              >
                <span className="project-mark" aria-hidden="true">
                  {project.name[0]}
                </span>
                <span className="work-name">{project.name}</span>
                <span className="row-rule" aria-hidden="true" />
                <span className="work-kind">{project.category}</span>
              </Link>
            ))}
        </div>
      </section>
      <section
        className="index-section"
        id="wins"
        aria-labelledby="wins-heading"
      >
        <h2 id="wins-heading">wins &amp; milestones</h2>
        <div className="milestone-list">
          {wins.map((win) => (
            <div className="milestone" key={win.name}>
              <div>
                <h3>
                  {win.post ? (
                    <Link
                      href={win.post}
                      target="_blank"
                      rel="noreferrer"
                      className="milestone-link"
                    >
                      {win.name}
                    </Link>
                  ) : (
                    win.name
                  )}
                </h3>
                <p>{win.detail}</p>
              </div>
              <Badge variant="secondary">{win.result}</Badge>
            </div>
          ))}
        </div>
        <Link href="/events" className="quiet-link">
          All hackathons &amp; events
        </Link>
      </section>

      <NotebookFooter />
    </main>
  );
}
