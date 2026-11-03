"use client";

import { usePathname } from "next/navigation";
import { type RefObject, useEffect, useState } from "react";

export function ScrollEdges({
  axis = "vertical",
  target,
}: {
  axis?: "horizontal" | "vertical";
  target?: RefObject<HTMLDivElement | null>;
}) {
  const pathname = usePathname();
  const [edges, setEdges] = useState({ start: false, end: false });

  // biome-ignore lint/correctness/useExhaustiveDependencies: Rebind scroll boundaries after route navigation.
  useEffect(() => {
    const element = target?.current;
    const surface = element || document.documentElement;
    const eventTarget = element || window;
    const update = () => {
      const position =
        axis === "horizontal" ? surface.scrollLeft : window.scrollY;
      const extent =
        axis === "horizontal"
          ? surface.scrollWidth - surface.clientWidth
          : surface.scrollHeight - window.innerHeight;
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
          data-visible={edges[side]}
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
