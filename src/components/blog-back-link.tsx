"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { AnimatedBackLink } from "@/components/animated-back-link";

function ArticleBackLink({ homeSection }: { homeSection?: "blog" | "recent" }) {
  return (
    <AnimatedBackLink
      href={homeSection ? `/#${homeSection}` : "/blogs"}
      label={homeSection ? "Back to home" : "Back to blog"}
      showLabel
    />
  );
}

function BackLinkFromSearchParams() {
  const from = useSearchParams().get("from");
  return (
    <ArticleBackLink
      homeSection={from === "blog" || from === "recent" ? from : undefined}
    />
  );
}

export function BlogBackLink() {
  return (
    <Suspense fallback={<ArticleBackLink />}>
      <BackLinkFromSearchParams />
    </Suspense>
  );
}
