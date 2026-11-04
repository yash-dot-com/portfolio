import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotebookFooter } from "@/components/notebook";
import { PreviewLink } from "@/components/preview-link";
import { Button } from "@/components/ui/button";
import { posts } from "@/lib/posts";

type Props = { params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  return post
    ? { title: `${post.title} · Yash Sonalekar`, description: post.summary }
    : {};
}
export default async function PostPage({ params }: Props) {
  const { slug } = await params;
  const post = posts.find((item) => item.slug === slug);
  if (!post) notFound();
  return (
    <main className="notebook-page notebook-width notes-page">
      <header className="notebook-page-heading">
        <PreviewLink href="/blogs" className="blog-index-link">
          blog
        </PreviewLink>
        <h1>{post.title}</h1>
        <p>{post.introduction}</p>
      </header>
      <article>
        {post.sections.map((section) => (
          <section key={section.title} className="detail-section">
            <h2>{section.title}</h2>
            <ul className="digest-points">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}
        <section className="document-section" aria-label={post.documentTitle}>
          <div className="document-heading">
            <div>
              <h2>{post.documentTitle}</h2>
              <p>{post.documentSize}</p>
            </div>
            <Button asChild variant="outline">
              <a href={post.document} target="_blank" rel="noreferrer">
                Open PDF in a new tab
              </a>
            </Button>
          </div>
        </section>
      </article>
      <NotebookFooter />
    </main>
  );
}
