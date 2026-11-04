"use client";

import { Moon, Sun } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { PreviewLink } from "@/components/preview-link";
import { Button } from "@/components/ui/button";

const navigation = [
  { href: "/", label: "home" },
  { href: "/work", label: "work" },
  { href: "/blogs", label: "notes" },
  { href: "/events", label: "events" },
];

export function SiteHeader() {
  const [dark, setDark] = useState(false);
  const pathname = usePathname();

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
        {navigation.map((item) => (
          <PreviewLink
            href={item.href}
            key={item.href}
            aria-current={
              item.href === "/"
                ? pathname === "/"
                  ? "page"
                  : undefined
                : pathname.startsWith(item.href)
                  ? "page"
                  : undefined
            }
          >
            {item.label}
          </PreviewLink>
        ))}
        <span className="site-nav-divider" aria-hidden="true" />
        <PreviewLink
          className="site-nav-social"
          href="https://github.com/yash-dot-com"
          target="_blank"
          rel="noreferrer"
        >
          github
        </PreviewLink>
        <PreviewLink
          className="site-nav-social"
          href="https://www.linkedin.com/in/yash-sonalekar/"
          target="_blank"
          rel="noreferrer"
        >
          linkedin
        </PreviewLink>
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
