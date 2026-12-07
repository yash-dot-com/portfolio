"use client";

import { usePathname } from "next/navigation";
import { HomeSectionMenu } from "@/components/home-section-menu";
import { PageLink as Link } from "@/components/page-link";

const navigation = [
  { href: "/", label: "home" },
  { href: "/blogs", label: "writing" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const [, section] = pathname.split("/");
  const activeHref =
    section === "projects" || section === "events"
      ? "/"
      : section === "hello-world"
        ? "/blogs"
        : `/${section}`;
  const activeIndex = navigation.findIndex((item) => item.href === activeHref);

  const hideDesktopNav = onHome || pathname === "/blogs";

  return (
    <header
      className="site-header"
      data-hide-desktop-nav={hideDesktopNav || undefined}
    >
      <nav className="site-nav" aria-label="Primary navigation">
        {navigation.map((item, index) => (
          <Link
            href={item.href}
            key={item.href}
            slideDirection={index <= activeIndex ? "back" : "forward"}
            aria-current={
              pathname === item.href
                ? "page"
                : activeHref === item.href
                  ? "location"
                  : undefined
            }
          >
            {item.label}
          </Link>
        ))}
        <span className="site-nav-divider" aria-hidden="true" />
        <Link
          className="site-nav-social"
          href="https://github.com/yash-dot-com"
          target="_blank"
          rel="noreferrer"
        >
          github
        </Link>
        <Link
          className="site-nav-social"
          href="https://www.linkedin.com/in/yash-sonalekar/"
          target="_blank"
          rel="noreferrer"
        >
          linkedin
        </Link>
      </nav>
      {onHome && <HomeSectionMenu />}
    </header>
  );
}
