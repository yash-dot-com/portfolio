"use client";

import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PageLink as Link } from "@/components/page-link";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "/", label: "home" },
  { href: "/blogs", label: "blog" },
  { href: "/events", label: "events" },
];

export function SiteHeader() {
  const [dark, setDark] = useState(false);
  const pathname = usePathname();
  const [, section] = pathname.split("/");
  const activeHref =
    section === "projects"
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

  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", next);
    setDark(next);
    try {
      localStorage.setItem("portfolio-theme", next ? "dark" : "light");
    } catch {}
  }

  return (
    <header className="site-header">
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
        <Button
          variant="ghost"
          size="icon"
          type="button"
          className="theme-toggle"
          onClick={toggleTheme}
          aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
          title={dark ? "Switch to light mode" : "Switch to dark mode"}
        >
          <Sun className="theme-sun" size={15} aria-hidden="true" />
          <Moon className="theme-moon" size={15} aria-hidden="true" />
        </Button>
      </nav>
    </header>
  );
}
