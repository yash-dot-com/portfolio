"use client";

import { Moon, Sun } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  const [dark, setDark] = useState(false);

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
    <div className="appearance-control">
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
    </div>
  );
}
