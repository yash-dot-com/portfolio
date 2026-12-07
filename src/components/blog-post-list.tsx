import { PreviewLink as Link } from "@/components/preview-link";
import { PreviewLinkGroup } from "@/components/preview-link-group";
import { getPreviewThumbnails } from "@/lib/link-previews";
import { posts } from "@/lib/posts";

const thumbnails = getPreviewThumbnails(
  posts.map((post) => `/blogs/${post.slug}`),
);

export function BlogPostList({ fromHome = false }: { fromHome?: boolean }) {
  const query = fromHome ? { from: "blog" } : undefined;

  return (
    <PreviewLinkGroup className="notes-list" thumbnails={thumbnails}>
      {posts.map((post) => (
        <Link
          href={{ pathname: `/blogs/${post.slug}`, query }}
          className="note-row"
          key={post.slug}
        >
          <span>{post.title}</span>
          <span className="row-rule" aria-hidden="true" />
          <time dateTime={post.date}>{post.displayDate}</time>
        </Link>
      ))}
      <Link href={{ pathname: "/hello-world", query }} className="note-row">
        <span>Hello World!</span>
        <span className="row-rule" aria-hidden="true" />
        <time dateTime="2026-06-26">Jun 26, 2026</time>
      </Link>
    </PreviewLinkGroup>
  );
}
