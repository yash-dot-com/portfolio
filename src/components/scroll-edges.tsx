"use client";

import { usePathname } from "next/navigation";
import { type RefObject, useEffect, useLayoutEffect, useState } from "react";

function edgeOpacity(distance: number) {
  const progress = Math.min(1, Math.max(0, (distance - 1) / 64));
  return (progress * progress * (3 - 2 * progress)).toFixed(2);
}

export function syncViewportScrollEdges() {
  const content = document.getElementById("main-content");
  const layer = document.querySelector<HTMLElement>(".scroll-edges-vertical");
  if (!content || !layer) return;

  // The smoother can still be moving after the browser reaches a scroll limit.
  const { top, bottom } = content.getBoundingClientRect();
  const viewportHeight = document.documentElement.clientHeight;
  const start = edgeOpacity(-top);
  const end = edgeOpacity(bottom - viewportHeight);
  if (layer.style.getPropertyValue("--scroll-start-opacity") !== start)
    layer.style.setProperty("--scroll-start-opacity", start);
  if (layer.style.getPropertyValue("--scroll-end-opacity") !== end)
    layer.style.setProperty("--scroll-end-opacity", end);
}

export function ScrollEdges({
  axis = "vertical",
  target,
}: {
  axis?: "horizontal" | "vertical";
  target?: RefObject<HTMLDivElement | null>;
}) {
  const pathname = usePathname();
  const [edges, setEdges] = useState({ start: false, end: false });

  useLayoutEffect(() => {
    if (axis !== "vertical") return;
    const content = document.getElementById("main-content");
    if (!content) return;

    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        syncViewportScrollEdges();
      });
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(content);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    syncViewportScrollEdges();

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [axis]);

  // biome-ignore lint/correctness/useExhaustiveDependencies: Rebind scroll boundaries after route navigation.
  useEffect(() => {
    if (axis !== "horizontal") return;
    const element = target?.current;
    const surface = element || document.documentElement;
    const eventTarget = element || window;
    const update = () => {
      const position = surface.scrollLeft;
      const extent = surface.scrollWidth - surface.clientWidth;
      const start = position > 2;
      const end = extent - position > 2;
      setEdges((previous) =>
        previous.start === start && previous.end === end
          ? previous
          : { start, end },
      );
    };
    update();
    eventTarget.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    const observer = new ResizeObserver(update);
    observer.observe(element || document.body);
    return () => {
      eventTarget.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      observer.disconnect();
    };
  }, [axis, target, pathname]);

  return (
    <div className={`scroll-edges scroll-edges-${axis}`} aria-hidden="true">
      {(["start", "end"] as const).map((side) => (
        <div
          key={side}
          className={`scroll-edge scroll-edge-${side}`}
          data-visible={axis === "horizontal" ? edges[side] : undefined}
        >
          <span />
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
      ))}
    </div>
  );
}
