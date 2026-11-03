import { PreviewLink as Link } from "@/components/preview-link";
import { Button } from "@/components/ui/button";

export function Identity() {
  return (
    <nav className="identity" aria-label="About and social links">
      <Link href="/">yash sonalekar</Link>
      <span aria-hidden="true">/</span>
      <Link
        href="https://github.com/yash-dot-com"
        target="_blank"
        rel="noreferrer"
      >
        github
      </Link>
      <span aria-hidden="true">/</span>
      <Link
        href="https://www.linkedin.com/in/yash-sonalekar/"
        target="_blank"
        rel="noreferrer"
      >
        linkedin
      </Link>
    </nav>
  );
}
export function BackHome() {
  return (
    <Button asChild variant="link" className="notebook-back">
      <Link href="/">home</Link>
    </Button>
  );
}
export function NotebookFooter() {
  return (
    <footer className="notebook-footer">
      <Link href="/" className="footer-name">
        yash sonalekar
      </Link>
      <nav aria-label="Explore">
        <Link href="/work">work</Link>
        <Link href="/lab">lab</Link>
        <Link href="/blogs">notes</Link>
        <Link href="/events">events</Link>
      </nav>
    </footer>
  );
}
