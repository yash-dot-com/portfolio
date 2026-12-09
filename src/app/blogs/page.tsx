import { ChevronDown } from "lucide-react";
import type { Metadata } from "next";
import { BlogPostList } from "@/components/blog-post-list";
import { BackLink, NotebookFooter } from "@/components/notebook";
import { upcomingJournalTopics } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Writing · Yash Sonalekar",
};

export default function BlogsPage() {
  return (
    <main className="notebook-page notebook-width notes-page">
      <header className="notebook-page-heading">
        <div className="detail-toolbar">
          <BackLink href="/#blog" label="Back to writing on Home" />
        </div>
        <h1>writing</h1>
        <p>
          Personal notes on what I’m building, learning, and thinking about.
        </p>
      </header>
      <section className="index-section" aria-labelledby="journal-published">
        <h2 className="journal-heading" id="journal-published">
          published
        </h2>
        <BlogPostList />
      </section>
      <section className="index-section" aria-labelledby="journal-upcoming">
        <h2 className="journal-heading" id="journal-upcoming">
          upcoming
        </h2>
        {upcomingJournalTopics.map(({ title, entries }) => (
          <details className="journal-topic" key={title}>
            <summary data-interface-sound="disclosure">
              <h3>
                {title}
                <span className="row-rule" aria-hidden="true" />
                <ChevronDown size={14} aria-hidden="true" />
              </h3>
            </summary>
            <div className="journal-topic-content">
              <ul className="digest-points journal-upcoming-list">
                {entries.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </div>
          </details>
        ))}
      </section>
      <NotebookFooter />
    </main>
  );
}
