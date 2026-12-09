"use client";

import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import {
  createContext,
  type ReactNode,
  Suspense,
  useCallback,
  useLayoutEffect,
  useRef,
} from "react";
import { syncViewportScrollEdges } from "./scroll-edges";

type SelectionOrigin = {
  entryId: string;
  sectionId: string;
  href: string;
  linkIndex?: number;
  top?: number;
};

type PageEntry = {
  id: string;
  href: string;
  previousId?: string;
  position?: number;
  origin?: SelectionOrigin;
};

type Navigation = {
  destination: string;
  hash?: string;
  direction?: SlideDirection;
  previousId?: string;
  position?: number;
  origin?: SelectionOrigin;
};

export type SlideDirection = "forward" | "back";

type NavigationOptions = {
  back: boolean;
  replace: boolean;
  slideDirection?: SlideDirection;
};

type RouteSlide = {
  transition: ViewTransition;
  complete: () => void;
  awaitingPopState: boolean;
};

const slideWaitLimit = 450;
const slideEasing = "cubic-bezier(0.32, 0, 0.24, 1)";

export const PageNavigationContext = createContext<
  ((link: HTMLAnchorElement, options: NavigationOptions) => boolean) | null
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
  syncViewportScrollEdges();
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

function matchingLinks(section: Element, href: string) {
  return Array.from(
    section.querySelectorAll<HTMLAnchorElement>("a[href]"),
  ).filter((link) => link.href === href);
}

function findSelection(origin: SelectionOrigin | undefined) {
  if (!origin) return;
  const section = document.getElementById(origin.sectionId);
  if (!section?.closest(".notebook-home")) return;
  return matchingLinks(section, origin.href)[origin.linkIndex ?? 0];
}

function PageCommit({ onCommit }: { onCommit: () => void }) {
  const pathname = usePathname();
  const search = useSearchParams();

  // biome-ignore lint/correctness/useExhaustiveDependencies: Run after Next commits the new location.
  useLayoutEffect(onCommit, [onCommit, pathname, search]);
  return null;
}

export function PageNavigation({ children }: { children: ReactNode }) {
  const router = useRouter();
  const current = useRef<PageEntry>(undefined);
  const entries = useRef(new Map<string, PageEntry>());
  const positions = useRef(new Map<string, number>());
  const pending = useRef<Navigation>(undefined);
  const fallbackSlide = useRef<Animation>(undefined);
  const slide = useRef<RouteSlide>(undefined);
  const heldScroll = useRef<{
    smoother: ScrollSmoother;
    timer: ReturnType<typeof setTimeout>;
  }>(undefined);

  const getEntry = useCallback(
    (id: string) => entries.current.get(id) ?? readScrollSnapshot(id),
    [],
  );

  const releaseScroll = useCallback(() => {
    const held = heldScroll.current;
    if (!held) return;
    heldScroll.current = undefined;
    clearTimeout(held.timer);
    if (ScrollSmoother.get() === held.smoother) held.smoother.paused(false);
  }, []);

  const holdScroll = useCallback(() => {
    const smoother = ScrollSmoother.get();
    if (!smoother || heldScroll.current || smoother.paused()) return;

    // Keep the visible position fixed while the current view is still on screen.
    smoother.paused(true);
    heldScroll.current = { smoother, timer: setTimeout(releaseScroll, 1000) };
  }, [releaseScroll]);

  const cancelSlide = useCallback(() => {
    const current = slide.current;
    slide.current = undefined;
    if (!current) return;
    delete document.documentElement.dataset.pageSlide;
    current.transition.skipTransition();
    current.complete();
    releaseScroll();
  }, [releaseScroll]);

  const startSlide = useCallback(
    (
      direction: SlideDirection,
      update: () => void,
      awaitingPopState = false,
    ) => {
      // The smooth-scroll wrapper is fixed to the viewport when the smoother is active.
      if (
        reducedMotion() ||
        !document.startViewTransition ||
        !ScrollSmoother.get()
      )
        return false;

      let complete = () => {};
      let timeout: ReturnType<typeof setTimeout> | undefined;
      document.documentElement.dataset.pageSlide = direction;
      const committed = new Promise<void>((resolve) => {
        complete = resolve;
      });
      const transition = document.startViewTransition(() => {
        if (slide.current?.transition !== transition) return;

        // Release the old frame if this navigation needs longer to fetch.
        timeout = setTimeout(() => {
          if (slide.current?.transition === transition) cancelSlide();
        }, slideWaitLimit);
        update();
        return committed;
      });
      slide.current = { transition, complete, awaitingPopState };

      void transition.updateCallbackDone.then(
        () => clearTimeout(timeout),
        () => clearTimeout(timeout),
      );
      void transition.ready.catch(() => {});
      const clear = () => {
        if (slide.current?.transition === transition) {
          slide.current = undefined;
          delete document.documentElement.dataset.pageSlide;
          releaseScroll();
        }
      };
      void transition.finished.then(clear, clear);
      return true;
    },
    [cancelSlide, releaseScroll],
  );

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
    const navigation = pending.current;
    if (
      navigation?.hash !== undefined &&
      navigation.destination === pageKey(url) &&
      navigation.hash !== url.hash
    ) {
      // A cached route can retain a fragment from an earlier visit.
      url.hash = navigation.hash;
      window.history.replaceState(window.history.state, "", url);
    }
    const saved = readEntry();
    const activeSlide = slide.current;

    if (current.current?.href === url.href && current.current.id === saved?.id)
      return;

    releaseScroll();

    const previous = current.current;
    const initial = !previous;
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
            origin: navigation?.origin,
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

    if (!navigation) {
      activeSlide?.complete();
      return;
    }
    const returnPosition =
      navigation.destination === pageKey(url) ? navigation.position : undefined;
    // Recalculate the scroll range for the incoming content before it is painted.
    ScrollSmoother.get()?.refresh();
    restoreScroll(entry.position ?? returnPosition ?? anchorPosition(url));

    const origin =
      previous?.origin?.entryId === entry.id ? previous.origin : undefined;
    const target = findSelection(origin);
    if (target && origin?.top !== undefined) {
      const drift = target.getBoundingClientRect().top - origin.top;
      if (Math.abs(drift) > 1) restoreScroll(scrollPosition() + drift);
    }
    if (activeSlide) {
      holdScroll();
      activeSlide.complete();
    } else if (navigation.direction && !reducedMotion()) {
      fallbackSlide.current = document
        .querySelector("#main-content > main")
        ?.animate(
          [
            {
              opacity: 0.72,
              translate: navigation.direction === "forward" ? "16px" : "-16px",
            },
            { opacity: 1, translate: "0px" },
          ],
          { duration: 280, easing: slideEasing },
        );
    }
  }, [holdScroll, releaseScroll]);

  useLayoutEffect(() => {
    const original = window.history.scrollRestoration;
    ScrollTrigger.clearScrollMemory("manual");

    const onPopState = () => {
      if (slide.current?.awaitingPopState)
        slide.current.awaitingPopState = false;
      else cancelSlide();
      fallbackSlide.current?.cancel();
      const previous = current.current;
      const saved = readEntry();
      const destination = pageKey(new URL(window.location.href));
      savePosition(false);
      holdScroll();
      const samePage =
        previous && pageKey(new URL(previous.href)) === destination;
      let direction: SlideDirection | undefined;
      if (!samePage) {
        direction = "back";
        // A history jump can skip entries. Check the destination's full chain.
        for (
          let id = saved?.previousId;
          previous && id;
          id = getEntry(id)?.previousId
        ) {
          if (id === previous.id) {
            direction = "forward";
            break;
          }
        }
      }
      pending.current = {
        destination,
        direction,
      };
      if (samePage) commit();
    };
    const onPageHide = () => {
      cancelSlide();
      fallbackSlide.current?.cancel();
      savePosition(true);
      releaseScroll();
    };
    window.addEventListener("popstate", onPopState);
    window.addEventListener("pagehide", onPageHide);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("pagehide", onPageHide);
      ScrollTrigger.clearScrollMemory(original);
      fallbackSlide.current?.cancel();
      cancelSlide();
      releaseScroll();
    };
  }, [cancelSlide, commit, getEntry, holdScroll, releaseScroll, savePosition]);

  const navigate = useCallback(
    (
      link: HTMLAnchorElement,
      { back, replace, slideDirection }: NavigationOptions,
    ) => {
      const url = new URL(link.href);
      const destination = pageKey(url);
      if (destination === pageKey(new URL(window.location.href))) return false;
      cancelSlide();
      fallbackSlide.current?.cancel();

      // A hash-only link can update the URL without re-rendering the route.
      if (current.current?.href !== window.location.href) commit();
      const previous = current.current;
      savePosition(true);
      holdScroll();
      const parent = previous?.previousId
        ? getEntry(previous.previousId)
        : undefined;
      if (back && parent && pageKey(new URL(parent.href)) === destination) {
        if (!startSlide("back", () => window.history.back(), true))
          window.history.back();
        return true;
      }

      const direction = slideDirection ?? (back ? "back" : "forward");
      pending.current = {
        destination,
        hash: url.hash,
        direction,
        previousId: replace ? previous?.previousId : previous?.id,
        position: back ? positions.current.get(destination) : undefined,
      };
      const href = `${destination}${url.hash}`;
      const update = () => {
        if (replace) router.replace(href, { scroll: false });
        else router.push(href, { scroll: false });
      };
      if (
        !back &&
        previous &&
        link.closest(".notebook-home") &&
        link.matches(".work-row, .note-row, .recent-entry, .quiet-link")
      ) {
        const section = link.closest("section[id]");
        if (section) {
          const { top } = link.getBoundingClientRect();
          pending.current.origin = {
            entryId: previous.id,
            sectionId: section.id,
            href: link.href,
            linkIndex: matchingLinks(section, link.href).indexOf(link),
            top,
          };
        }
      }

      return startSlide(direction, update);
    },
    [
      cancelSlide,
      commit,
      getEntry,
      holdScroll,
      router,
      savePosition,
      startSlide,
    ],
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
