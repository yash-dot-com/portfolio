import { ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticleHeader } from "@/components/blog-article-header";
import { NotebookFooter } from "@/components/notebook";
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
  const documentDetails = `${post.documentTitle} (${post.documentSize})`;
  return (
    <main className="notebook-page notebook-width blog-article-page">
      <BlogArticleHeader
        title={post.title}
        date={post.date}
        displayDate={post.displayDate}
        introduction={post.introduction}
        action={
          <Button
            asChild
            variant="outline"
            size="sm"
            className="rounded-full font-normal"
          >
            <a
              href={post.document}
              target="_blank"
              rel="noreferrer"
              title={documentDetails}
              aria-label="Open PDF in a new tab"
              aria-description={documentDetails}
            >
              Open PDF
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          </Button>
        }
      />
      <article className="blog-article-body">
        {post.paragraphs?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {post.sections?.map((section) => (
          <section key={section.title} className="detail-section">
            <h2>{section.title}</h2>
            <ul className="digest-points">
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </section>
        ))}
      </article>
      <NotebookFooter />
    </main>
  );
}
