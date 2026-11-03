import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LazyPdf } from "@/components/lazy-pdf";
import { NotebookFooter } from "@/components/notebook";
import { PreviewLink as Link } from "@/components/preview-link";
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
      <Link href="/blogs" className="notebook-back">
        notes
      </Link>
      <header className="notebook-page-heading">
        <p className="detail-category">{post.kind}</p>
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
        <LazyPdf
          src={post.document}
          title={post.documentTitle}
          size={post.documentSize}
        />
      </article>
      <NotebookFooter />
    </main>
  );
}
