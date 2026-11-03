import { BackHome, NotebookFooter } from "@/components/notebook";
import { PreviewLink as Link } from "@/components/preview-link";
import { posts } from "@/lib/posts";
export default function BlogsPage() {
  return (
    <main className="notebook-page notebook-width notes-page">
      <BackHome />
      <header className="notebook-page-heading">
        <h1>notes</h1>
        <p>Things I’m learning, building, and figuring out.</p>
      </header>
      <section className="notes-list" aria-label="Published notes">
        {posts.map((post) => (
          <Link
            href={`/blogs/${post.slug}`}
            className="note-row"
            key={post.slug}
          >
            <span>{post.title}</span>
            <span className="row-rule" aria-hidden="true" />
            <span className="recent-kind">{post.kind}</span>
          </Link>
        ))}
        <Link href="/hello-world" className="note-row">
          <span>Hello World!</span>
          <span className="row-rule" aria-hidden="true" />
          <time dateTime="2026-06-26">Jun 26, 2026</time>
        </Link>
      </section>
      <NotebookFooter />
    </main>
  );
}
