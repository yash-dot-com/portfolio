"use client";

import { ScrollSmoother } from "gsap/ScrollSmoother";
import { usePathname } from "next/navigation";
import {
  type MouseEvent,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { ContactLinks } from "@/components/contact-links";
import { PageLink } from "@/components/page-link";
import { playInterfaceSound } from "@/lib/interface-sound";

const sections = [
  { id: "about", label: "About" },
  { id: "recent", label: "Recent" },
  { id: "projects", label: "Projects" },
  { id: "wins", label: "Wins & milestones" },
  { id: "blog", label: "Writing" },
  { id: "community", label: "Experience" },
];

const pageSections = new Map([
  ["projects", "projects"],
  ["events", "wins"],
  ["blogs", "blog"],
  ["hello-world", "blog"],
]);

function shimmerHeading(section: HTMLElement) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const heading = section.querySelector<HTMLElement>("h1, h2");
  if (!heading || heading.hasAttribute("data-section-arrival")) return;
  heading.setAttribute("data-section-arrival", "");
  heading.addEventListener(
    "animationend",
    () => heading.removeAttribute("data-section-arrival"),
    { once: true },
  );
}

export function HomeSectionMenu() {
  const pathname = usePathname();
  const onHome = pathname === "/";
  const SectionLink = onHome ? "a" : PageLink;
  const [current, setCurrent] = useState(sections[0]);
  const [hovered, setHovered] = useState<string>();
  const [destination, setDestination] = useState<string>();
  const [activation, setActivation] = useState(0);
  const [contactsOpen, setContactsOpen] = useState(false);
  const links = useRef<HTMLUListElement>(null);
  const pill = useRef<HTMLSpanElement>(null);
  const contactItem = useRef<HTMLLIElement>(null);
  const contactButton = useRef<HTMLButtonElement>(null);
  const pendingJump = useRef<{
    top: number;
    section: HTMLElement;
    timeout: number;
  }>(undefined);
  const scheduleUpdate = useRef<() => void>(undefined);
  const endSelection = useRef<{ id: string; reached: boolean }>(undefined);
  const pendingSection = onHome ? destination : undefined;
  const selected = onHome
    ? (pendingSection ?? current.id)
    : pageSections.get(pathname.split("/")[1]);
  const preview =
    pendingSection ?? hovered ?? (contactsOpen ? "contact" : selected);

  useLayoutEffect(() => {
    const indicator = pill.current;
    // The link changes between an anchor and a PageLink. Its row stays mounted.
    const row = links.current
      ?.querySelector(`[data-menu-item="${preview}"]`)
      ?.closest("li");
    if (!indicator) return;
    if (!row) {
      indicator.style.inlineSize = "0";
      return;
    }

    const placePill = () => {
      indicator.style.inlineSize = `${row.offsetWidth}px`;
      indicator.style.translate = `0 ${row.offsetTop}px`;
    };
    placePill();
    const size = new ResizeObserver(placePill);
    size.observe(row);
    return () => size.disconnect();
  }, [preview]);

  useEffect(() => {
    if (!contactsOpen) return;

    const dismiss = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !contactItem.current?.contains(event.target)
      )
        setContactsOpen(false);
    };
    const dismissOnEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      event.preventDefault();
      setContactsOpen(false);
      contactButton.current?.focus({ preventScroll: true });
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", dismissOnEscape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", dismissOnEscape);
    };
  }, [contactsOpen]);

  useEffect(() => {
    if (!onHome) return;
    const content = document.getElementById("main-content");
    if (!content) return;

    const compactViewport = window.matchMedia(
      "(max-width: 1000px), (hover: none)",
    );
    const targets = sections
      .flatMap((section) => {
        const element = document.getElementById(section.id);
        return element ? [{ section, element }] : [];
      })
      .reverse();
    let active: (typeof sections)[number] | undefined;
    let frame = 0;

    const releaseJump = () => {
      const jump = pendingJump.current;
      if (!jump) return;
      window.clearTimeout(jump.timeout);
      pendingJump.current = undefined;
      setDestination(undefined);
    };
    const update = () => {
      frame = 0;
      if (compactViewport.matches) return;
      const viewportHeight = document.documentElement.clientHeight;
      const readingLine = Math.min(300, viewportHeight * 0.42);
      const { top, bottom } = content.getBoundingClientRect();
      const jump = pendingJump.current;
      if (
        jump &&
        Math.abs(
          (ScrollSmoother.get()?.scrollTop() ?? window.scrollY) - jump.top,
        ) <= 1
      ) {
        releaseJump();
        shimmerHeading(jump.section);
      }
      const atEnd = top < -1 && bottom <= viewportHeight + 2;
      // A newly opened Home section can land at its shared scroll limit.
      if (!active && atEnd && !endSelection.current) {
        const id = window.location.hash.slice(1);
        if (targets.some(({ section }) => section.id === id)) {
          endSelection.current = { id, reached: true };
        }
      }
      const selection = endSelection.current;
      if (selection) {
        if (atEnd) selection.reached = true;
        else if (selection.reached) endSelection.current = undefined;
      }
      const target = atEnd
        ? (targets.find(({ section }) => section.id === selection?.id) ??
          targets[0])
        : targets.find(
            ({ element }) => element.getBoundingClientRect().top <= readingLine,
          );
      const section = target?.section ?? sections[0];
      if (section === active) return;
      active = section;
      setCurrent(section);
    };
    const schedule = () => {
      if (!frame && !compactViewport.matches)
        frame = requestAnimationFrame(update);
    };
    scheduleUpdate.current = schedule;

    const sizes = new ResizeObserver(schedule);
    sizes.observe(content);
    // Smooth scrolling moves the rendered content after the native scroll event.
    const movement = new MutationObserver(schedule);
    movement.observe(content, { attributes: true, attributeFilter: ["style"] });
    compactViewport.addEventListener("change", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("wheel", releaseJump, { passive: true });
    window.addEventListener("resize", schedule);
    update();

    return () => {
      cancelAnimationFrame(frame);
      scheduleUpdate.current = undefined;
      sizes.disconnect();
      movement.disconnect();
      compactViewport.removeEventListener("change", schedule);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("wheel", releaseJump);
      window.removeEventListener("resize", schedule);
      releaseJump();
      endSelection.current = undefined;
    };
  }, [onHome]);

  function jumpTo(event: MouseEvent<HTMLAnchorElement>, id: string) {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.altKey ||
      event.shiftKey
    )
      return;
    const section = document.getElementById(id);
    if (!section) return;

    event.preventDefault();
    const hash = `#${id}`;
    if (window.location.hash !== hash)
      window.history.replaceState(window.history.state, "", hash);

    const root = document.documentElement;
    const smoother = ScrollSmoother.get();
    const padding =
      Number.parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const margin =
      Number.parseFloat(getComputedStyle(section).scrollMarginTop) || 0;
    const position = smoother?.scrollTop() ?? window.scrollY;
    const target =
      position + section.getBoundingClientRect().top - padding - margin;
    const max = Math.max(
      0,
      (document.scrollingElement?.scrollHeight ?? 0) - root.clientHeight,
    );
    const top = Math.min(max, Math.max(0, target));
    if (Math.abs(top - position) > 1)
      playInterfaceSound(top > position ? "stepForward" : "stepBack");
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.clearTimeout(pendingJump.current?.timeout);
    pendingJump.current = {
      top,
      section,
      timeout: window.setTimeout(() => {
        pendingJump.current = undefined;
        setDestination(undefined);
      }, 1200),
    };
    setDestination(id);
    setActivation((count) => count + 1);

    // Two sections near the footer can share the same scroll limit.
    endSelection.current =
      max > 0 && target >= max - 1 ? { id, reached: false } : undefined;
    if (smoother) smoother.scrollTo(top, !reduce);
    else window.scrollTo({ top, behavior: reduce ? "instant" : "smooth" });
    scheduleUpdate.current?.();
  }

  return (
    <nav
      className="home-section-menu"
      aria-label={onHome ? "On this page" : "Portfolio navigation"}
      onPointerLeave={() => setHovered(undefined)}
    >
      <span ref={pill} className="home-section-pill" aria-hidden="true">
        <span
          key={activation}
          className="home-section-pill-fill"
          data-activated={activation > 0 || undefined}
        />
      </span>
      <ul ref={links} id="home-section-links" className="home-section-links">
        {sections.map(({ id, label }) => (
          <li key={id}>
            <SectionLink
              href={`${onHome ? "" : "/"}#${id}`}
              {...(!onHome && { slideDirection: "back" as const })}
              aria-current={selected === id ? "location" : undefined}
              data-menu-item={id}
              data-preview={preview === id || undefined}
              onPointerEnter={() => setHovered(id)}
              onClick={(event) => {
                setContactsOpen(false);
                if (onHome) jumpTo(event, id);
              }}
            >
              {label}
            </SectionLink>
          </li>
        ))}
        <li ref={contactItem}>
          <button
            ref={contactButton}
            type="button"
            data-menu-item="contact"
            data-interface-sound="disclosure"
            data-preview={preview === "contact" || undefined}
            aria-expanded={contactsOpen}
            aria-controls="home-contact-links"
            onPointerEnter={() => setHovered("contact")}
            onClick={() => setContactsOpen((open) => !open)}
          >
            Contact
          </button>
          <div
            id="home-contact-links"
            className="home-contact-panel"
            data-open={contactsOpen || undefined}
            inert={!contactsOpen}
          >
            <ContactLinks />
          </div>
        </li>
      </ul>
    </nav>
  );
}
