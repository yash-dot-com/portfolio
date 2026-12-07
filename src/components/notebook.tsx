import { AnimatedBackLink } from "@/components/animated-back-link";
import { PreviewLink as Link } from "@/components/preview-link";

export function BackLink({ href, label }: { href: string; label: string }) {
  return <AnimatedBackLink href={href} label={label} />;
}

export function NotebookFooter() {
  return (
    <footer className="notebook-footer">
      <Link href="/" className="footer-name">
        yash sonalekar
      </Link>
      <nav aria-label="Explore">
        <Link href="/blogs">journal</Link>
        <Link href="/events">events</Link>
      </nav>
    </footer>
  );
}
