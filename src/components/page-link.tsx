"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ComponentProps, useContext, useRef } from "react";
import { PageNavigationContext } from "@/components/page-navigation";

export function PageLink({
  href,
  onClick,
  onNavigate,
  scroll,
  returnToPrevious = false,
  ...props
}: ComponentProps<typeof Link> & { returnToPrevious?: boolean }) {
  const navigate = useContext(PageNavigationContext);
  const pathname = usePathname();
  const clickedHref = useRef<string>(undefined);
  const linkPath =
    typeof href === "string" ? href.split(/[?#]/, 1)[0] : href.pathname;

  return (
    <Link
      {...props}
      href={href}
      scroll={navigate && linkPath && linkPath !== pathname ? false : scroll}
      onClick={(event) => {
        clickedHref.current = event.currentTarget.href;
        onClick?.(event);
      }}
      onNavigate={(event) => {
        let prevented = false;
        onNavigate?.({
          preventDefault: () => {
            prevented = true;
            event.preventDefault();
          },
        });
        if (prevented || !clickedHref.current) return;
        if (
          navigate?.(
            new URL(clickedHref.current),
            returnToPrevious,
            props.replace ?? false,
          )
        ) {
          event.preventDefault();
        }
      }}
    />
  );
}
