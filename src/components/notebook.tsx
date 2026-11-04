import { PreviewLink as Link } from "@/components/preview-link";
export function NotebookFooter() {
  return (
    <footer className="notebook-footer">
      <Link href="/" className="footer-name">
        yash sonalekar
      </Link>
      <nav aria-label="Explore">
        <Link href="/work">work</Link>
        <Link href="/blogs">blog</Link>
        <Link href="/events">events</Link>
      </nav>
    </footer>
  );
}
