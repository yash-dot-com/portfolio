import { BlogPostList } from "@/components/blog-post-list";
import { NotebookFooter } from "@/components/notebook";

export default function BlogsPage() {
  return (
    <main className="notebook-page notebook-width notes-page">
      <header className="notebook-page-heading">
        <h1>blog</h1>
        <p>Things I’m learning, building, and figuring out.</p>
      </header>
      <section aria-label="Blog posts">
        <BlogPostList />
      </section>
      <NotebookFooter />
    </main>
  );
}
