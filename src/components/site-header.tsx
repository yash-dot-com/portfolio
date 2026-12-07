"use client";

import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { type MouseEvent, useEffect, useRef, useState } from "react";
import { HomeSectionMenu } from "@/components/home-section-menu";
import { PageLink as Link } from "@/components/page-link";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "/", label: "home" },
  { href: "/blogs", label: "writing" },
];

export function SiteHeader() {
  const [dark, setDark] = useState(false);
  const themeReveal = useRef<{ requestedDark: boolean }>(undefined);
  const pathname = usePathname();
  const [, section] = pathname.split("/");
  const activeHref =
    section === "projects" || section === "events"
      ? "/"
      : section === "hello-world"
        ? "/blogs"
        : `/${section}`;
  const activeIndex = navigation.findIndex((item) => item.href === activeHref);

  useEffect(() => {
    const query = window.matchMedia("(prefers-color-scheme: dark)");
    const sync = () =>
      setDark(document.documentElement.classList.contains("dark"));
    const followSystem = () => {
      let saved: string | null = null;
      try {
        saved = localStorage.getItem("portfolio-theme");
      } catch {}
      if (!saved) {
        document.documentElement.classList.toggle("dark", query.matches);
        sync();
      }
    };
    sync();
    query.addEventListener("change", followSystem);
    return () => query.removeEventListener("change", followSystem);
  }, []);

  function applyTheme(next: boolean) {
    const root = document.documentElement;
    root.dataset.themeChanging = "";
    root.classList.toggle("dark", next);
    // Commit the palette before allowing individual hover transitions again.
    void root.offsetWidth;
    delete root.dataset.themeChanging;
    setDark(next);
    try {
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    } catch {}
  }

  function revealTheme(button: HTMLButtonElement, next: boolean) {
    const root = document.documentElement;
    if (!document.startViewTransition || root.dataset.pageSlide) {
      applyTheme(next);
      return;
    }

    const { left, top, width, height } = button.getBoundingClientRect();
    const x = left + width / 2;
    const y = top + height / 2;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    root.style.setProperty("--theme-reveal-origin", `${x}px ${y}px`);
    root.style.setProperty(
      "--theme-reveal-radius",
      `${Math.ceil(radius) + 1}px`,
    );
    root.dataset.themeReveal = "";

    const reveal = { requestedDark: next };
    themeReveal.current = reveal;
    const transition = document.startViewTransition(() => applyTheme(next));
    const finish = () => {
      themeReveal.current = undefined;
      delete root.dataset.themeReveal;
      root.style.removeProperty("--theme-reveal-origin");
      root.style.removeProperty("--theme-reveal-radius");
      if (reveal.requestedDark !== next && button.isConnected)
        revealTheme(button, reveal.requestedDark);
    };
    void transition.ready.catch(() => {});
    void transition.finished.then(finish, finish);
  }

  function toggleTheme(event: MouseEvent<HTMLButtonElement>) {
    const reveal = themeReveal.current;
    if (reveal) {
      reveal.requestedDark = !reveal.requestedDark;
      return;
    }

    revealTheme(
      event.currentTarget,
      !document.documentElement.classList.contains("dark"),
    );
  }

  const onHome = pathname === "/";
  const hideDesktopNav = onHome || pathname === "/blogs";
  const themeToggle = (
    <Button
      variant="ghost"
      size="icon"
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      title={dark ? "Switch to light mode" : "Switch to dark mode"}
    >
      <span className="theme-toggle-icon" aria-hidden="true">
        <Sun className="theme-sun" size={15} />
        <Moon className="theme-moon" size={15} />
      </span>
    </Button>
  );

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
        {themeToggle}
      </nav>
      {onHome && <HomeSectionMenu />}
    </header>
  );
}
