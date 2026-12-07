"use client";

import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname, useSearchParams } from "next/navigation";
import {
  createContext,
  type ReactNode,
  Suspense,
  useCallback,
  useLayoutEffect,
  useRef,
} from "react";

type PageEntry = {
  id: string;
  href: string;
  previousId?: string;
  position?: number;
};

type Navigation = {
  destination: string;
  previousId?: string;
  position?: number;
};

export const PageNavigationContext = createContext<
  ((destination: URL, back: boolean, replace: boolean) => boolean) | null
>(null);

function pageKey(url: URL) {
  return `${url.pathname}${url.search}`;
}

function readEntry(): PageEntry | undefined {
  return window.history.state?.portfolioPage;
}

function writeEntry(entry: PageEntry) {
  window.history.replaceState(
    { ...window.history.state, portfolioPage: entry },
    "",
  );
}

function readScrollSnapshot(id: string): PageEntry | undefined {
  try {
    const snapshot = window.sessionStorage.getItem(`portfolio-page:${id}`);
    return snapshot ? JSON.parse(snapshot) : undefined;
  } catch {
    return undefined;
  }
}

function saveScrollSnapshot(entry: PageEntry) {
  try {
    window.sessionStorage.setItem(
      `portfolio-page:${entry.id}`,
      JSON.stringify(entry),
    );
  } catch {}
}

function scrollPosition() {
  return ScrollSmoother.get()?.scrollTop() ?? window.scrollY;
}

function restoreScroll(position: number) {
  const max =
    (document.scrollingElement?.scrollHeight ?? 0) - window.innerHeight;
  const top = Math.max(0, Math.min(position, max));
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTop(top);
  else window.scrollTo({ top, behavior: "instant" });
}

function anchorPosition(url: URL) {
  const anchor = document.getElementById(url.hash.slice(1));
  if (!anchor) return 0;
  const margin =
    Number.parseFloat(getComputedStyle(anchor).scrollMarginTop) || 0;
  const padding =
    Number.parseFloat(
      getComputedStyle(document.documentElement).scrollPaddingTop,
    ) || 0;
  return (
    scrollPosition() + anchor.getBoundingClientRect().top - margin - padding
  );
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function PageCommit({ onCommit }: { onCommit: () => void }) {
  const pathname = usePathname();
  const search = useSearchParams();

  // biome-ignore lint/correctness/useExhaustiveDependencies: Run after Next commits the new location.
  useLayoutEffect(onCommit, [onCommit, pathname, search]);
  return null;
}

export function PageNavigation({ children }: { children: ReactNode }) {
  const current = useRef<PageEntry>(undefined);
  const entries = useRef(new Map<string, PageEntry>());
  const positions = useRef(new Map<string, number>());
  const pending = useRef<Navigation>(undefined);
  const fade = useRef<Animation>(undefined);

  const savePosition = useCallback((persist: boolean) => {
    const entry = current.current;
    if (!entry) return;
    entry.position = scrollPosition();
    positions.current.set(pageKey(new URL(entry.href)), entry.position);
    saveScrollSnapshot(entry);
    if (persist) writeEntry(entry);
  }, []);

  const commit = useCallback(() => {
    const url = new URL(window.location.href);
    const saved = readEntry();
    const navigation = pending.current;

    if (current.current?.href === url.href && current.current.id === saved?.id)
      return;

    const initial = !current.current;
    const timing = performance.getEntriesByType("navigation")[0] as
      | PerformanceNavigationTiming
      | undefined;
    const reloading = initial && timing?.type === "reload";
    const entry: PageEntry =
      saved?.href === url.href
        ? (entries.current.get(saved.id) ??
          readScrollSnapshot(saved.id) ??
          saved)
        : {
            id: `${performance.timeOrigin}:${entries.current.size}`,
            href: url.href,
            previousId: navigation?.previousId,
          };

    // A reload starts at the top. Other history entries keep their offsets.
    if (reloading) {
      delete entry.position;
      saveScrollSnapshot(entry);
    }

    current.current = entry;
    entries.current.set(entry.id, entry);
    writeEntry(entry);
    if (!initial) window.history.scrollRestoration = "manual";
    pending.current = undefined;

    if (initial) {
      if (reloading) restoreScroll(0);
      else if (entry.position !== undefined) restoreScroll(entry.position);
      return;
    }

    if (!navigation) return;
    const returnPosition =
      navigation.destination === pageKey(url) ? navigation.position : undefined;
    restoreScroll(entry.position ?? returnPosition ?? anchorPosition(url));

    const surface = document.getElementById("main-content");
    const opacity = surface ? Number(getComputedStyle(surface).opacity) : 1;
    fade.current?.cancel();
    if (surface && !reducedMotion()) {
      fade.current = surface.animate(
        [{ opacity: Math.min(opacity, 0.54) }, { opacity: 1 }],
        {
          duration: 260,
          easing: "cubic-bezier(0.22, 1, 0.36, 1)",
        },
      );
    }
  }, []);

  const fadeOut = useCallback(() => {
    const surface = document.getElementById("main-content");
    if (!surface || reducedMotion()) return;
    const opacity = getComputedStyle(surface).opacity;
    fade.current?.cancel();
    fade.current = surface.animate(
      [
        { opacity },
        { opacity: 0.68, offset: 0.22 },
        { opacity: 0.68, offset: 0.62 },
        { opacity: 1 },
      ],
      { duration: 680, easing: "ease-out" },
    );
  }, []);

  useLayoutEffect(() => {
    const original = window.history.scrollRestoration;
    ScrollTrigger.clearScrollMemory("manual");

    const onPopState = () => {
      const previous = current.current;
      const destination = pageKey(new URL(window.location.href));
      savePosition(false);
      pending.current = { destination };

      if (previous && pageKey(new URL(previous.href)) === destination) {
        commit();
      } else {
        fadeOut();
      }
    };
    const onPageHide = () => savePosition(true);
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pagehide", onPageHide);
      ScrollTrigger.clearScrollMemory(original);
      fade.current?.cancel();
    };
  }, [commit, fadeOut, savePosition]);

  const navigate = useCallback(
    (url: URL, back: boolean, replace: boolean) => {
      const destination = pageKey(url);
      if (destination === pageKey(new URL(window.location.href))) return false;

      // A hash-only link can update the URL without re-rendering the route.
      if (current.current?.href !== window.location.href) commit();
      const previous = current.current;
      savePosition(true);
      const parent = previous?.previousId
        ? (entries.current.get(previous.previousId) ??
          readScrollSnapshot(previous.previousId))
        : undefined;
      if (back && parent && pageKey(new URL(parent.href)) === destination) {
        window.history.back();
        return true;
      }

      pending.current = {
        destination,
        previousId: replace ? previous?.previousId : previous?.id,
        position: back ? positions.current.get(destination) : undefined,
      };
      fadeOut();
      return false;
    },
    [commit, fadeOut, savePosition],
  );

  return (
    <PageNavigationContext.Provider value={navigate}>
      {children}
      <Suspense fallback={null}>
        <PageCommit onCommit={commit} />
      </Suspense>
    </PageNavigationContext.Provider>
  );
}
