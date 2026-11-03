import { NotebookFooter } from "@/components/notebook";
import { PreviewLink as Link } from "@/components/preview-link";

export default function BlogPage() {
  return (
    <main className="notebook-page notebook-width notes-page">
      <Link href="/blogs" className="back-link">
        Back to blogs
      </Link>
      <header className="blog-header">
        <h1>Hello World</h1>
        <time className="subtle" dateTime="2026-06-26">
          June 26, 2026
        </time>
      </header>
      <p className="page-lead">
        This is the first entry in my notebook. More notes are on the way.
      </p>
      <NotebookFooter />
    </main>
  );
}
