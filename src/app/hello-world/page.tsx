import { BlogArticleHeader } from "@/components/blog-article-header";
import { NotebookFooter } from "@/components/notebook";

export default function BlogPage() {
  return (
    <main className="notebook-page notebook-width blog-article-page">
      <BlogArticleHeader
        title="Hello World"
        date="2026-06-26"
        displayDate="June 26, 2026"
        introduction="This is the first entry in my notebook. More notes are on the way."
      />
      <NotebookFooter />
    </main>
  );
}
