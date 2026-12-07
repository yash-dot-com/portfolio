import { ArrowUpRight } from "lucide-react";
import { PageLink } from "@/components/page-link";

export function ArchiveLink({
  href,
  children,
}: {
  href: string;
  children: string;
}) {
  return (
    <PageLink href={href} className="quiet-link archive-link">
      {children}
      <ArrowUpRight size={12} strokeWidth={1.5} aria-hidden="true" />
    </PageLink>
  );
}
