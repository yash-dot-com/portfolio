import type { ReactNode } from "react";
import { BlogBackLink } from "@/components/blog-back-link";

export function BlogArticleHeader({
  title,
  date,
  displayDate,
  introduction,
  action,
}: {
  title: string;
  date: string;
  displayDate: string;
  introduction: string;
  action?: ReactNode;
}) {
  return (
    <header className="blog-article-header">
      <BlogBackLink />
      <h1>{title}</h1>
      <div className="blog-article-meta">
        <time dateTime={date}>{displayDate}</time>
        {action}
      </div>
      <p className="blog-article-intro">{introduction}</p>
    </header>
  );
}
