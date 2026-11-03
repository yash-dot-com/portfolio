import { Identity, NotebookFooter } from "@/components/notebook";
import { PreviewLink as Link } from "@/components/preview-link";
import { Badge } from "@/components/ui/badge";
import { recent } from "@/lib/recent";

export default function HomePage() {
  return (
    <main className="notebook-home notebook-width">
      <Identity />
      <div className="introduction">
        <h1>
          I’m Yash. I build backends and AI systems, work with DevOps, and
          sometimes design because I love it.
        </h1>
        <ul className="intro-points">
          <li>
            I’m a backend engineer at heart. I use Python, TypeScript, and Rust.
          </li>
          <li>
            I’m exploring agentic systems and AI infrastructure. See my{" "}
            <Link href="/work">work</Link>,{" "}
            <Link href="/lab" className="ink-link">
              lab
            </Link>
            , and{" "}
            <Link href="/blogs" className="ink-link">
              notes
            </Link>
            .
          </li>
          <li>
            I’m looking for a{" "}
            <Link href="mailto:ysonalekar02@gmail.com" previewKey="internships">
              summer 2027 internship
            </Link>{" "}
            in backend, design, or AI engineering.{" "}
            <Link
              href="mailto:ysonalekar02@gmail.com"
              previewKey="contact"
              className="contact-link"
            >
              Let’s talk.
            </Link>
          </li>
        </ul>
      </div>
      <section className="home-recent" aria-labelledby="recent-heading">
        <header>
          <h2 id="recent-heading">recent</h2>
        </header>
        <div className="recent-list compact-recents">
          {recent.map((item) => (
            <Link
              href={item.href}
              key={item.href}
              className="recent-entry"
              target={item.href.startsWith("https://") ? "_blank" : undefined}
              rel={item.href.startsWith("https://") ? "noreferrer" : undefined}
            >
              <strong>{item.title}</strong>
              <span className="row-rule" aria-hidden="true" />
              <span className="recent-kind">{item.kind}</span>
            </Link>
          ))}
        </div>
      </section>
      <section className="index-section" id="community">
        <h2>community &amp; leadership</h2>
        <div className="milestone-list">
          <div className="milestone">
            <div>
              <h3>Web Development Head</h3>
              <p>I lead web initiatives, workshops, and event planning.</p>
            </div>
            <Badge variant="secondary">GDG PCCOE</Badge>
          </div>
          <div className="milestone">
            <div>
              <h3>Blind Coding Event Lead</h3>
              <p>I helped plan and run events with up to 150 registrations.</p>
            </div>
            <Badge variant="secondary">PCCOE</Badge>
          </div>
        </div>
      </section>
      <NotebookFooter />
    </main>
  );
}
