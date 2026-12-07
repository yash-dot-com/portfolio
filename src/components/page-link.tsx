"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { type ComponentProps, useContext, useRef } from "react";
import {
  PageNavigationContext,
  type SlideDirection,
} from "@/components/page-navigation";

export function PageLink({
  href,
  onClick,
  onNavigate,
  scroll,
  returnToPrevious = false,
  slideDirection,
  ...props
}: ComponentProps<typeof Link> & {
  returnToPrevious?: boolean;
  slideDirection?: SlideDirection;
}) {
  const navigate = useContext(PageNavigationContext);
  const pathname = usePathname();
  const clickedLink = useRef<HTMLAnchorElement>(null);
  const linkPath =
    typeof href === "string" ? href.split(/[?#]/, 1)[0] : href.pathname;

  return (
    <Link
      {...props}
      href={href}
      scroll={navigate && linkPath && linkPath !== pathname ? false : scroll}
      onClick={(event) => {
        clickedLink.current = event.currentTarget;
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
        if (prevented || !clickedLink.current) return;
        if (
          navigate?.(clickedLink.current, {
            back: returnToPrevious,
            replace: props.replace ?? false,
            slideDirection,
          })
        ) {
          event.preventDefault();
        }
      }}
    />
  );
}
