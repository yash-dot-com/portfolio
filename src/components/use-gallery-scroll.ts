"use client";

import { gsap } from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { type RefObject, useCallback, useEffect, useRef } from "react";

gsap.registerPlugin(ScrollToPlugin);

export function useGalleryScroll(target: RefObject<HTMLDivElement | null>) {
  const animation = useRef<gsap.core.Tween | null>(null);
  const destination = useRef(0);

  const stop = useCallback(() => {
    animation.current?.kill();
    animation.current = null;
  }, []);

  const scrollTo = useCallback(
    (left: number) => {
      const element = target.current;
      if (!element) return;
      stop();
      const x = Math.max(
        0,
        Math.min(left, element.scrollWidth - element.clientWidth),
      );
      destination.current = x;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        element.scrollLeft = x;
        return;
      }
      const snap = element.style.scrollSnapType;
      element.style.scrollSnapType = "none";
      const restore = () => {
        element.style.scrollSnapType = snap;
        animation.current = null;
      };
      animation.current = gsap.to(element, {
        duration: 0.6,
        ease: "power3.out",
        scrollTo: { x, autoKill: true },
        onComplete: restore,
        onInterrupt: restore,
      });
    },
    [target, stop],
  );

  useEffect(() => {
    const element = target.current;
    if (!element) return;
    const wheel = (event: WheelEvent) => {
      if (
        event.ctrlKey ||
        window.matchMedia("(prefers-reduced-motion: reduce), (pointer: coarse)")
          .matches
      )
        return;
      // Keep vertical page scrolling and touch gestures native.
      const delta = event.shiftKey ? event.deltaY : event.deltaX;
      if (
        !delta ||
        (!event.shiftKey && Math.abs(event.deltaY) > Math.abs(delta))
      )
        return;
      const scale =
        event.deltaMode === 1
          ? 16
          : event.deltaMode === 2
            ? element.clientWidth
            : 1;
      const current = animation.current
        ? destination.current
        : element.scrollLeft;
      const next = Math.max(
        0,
        Math.min(
          current + delta * scale,
          element.scrollWidth - element.clientWidth,
        ),
      );
      if (next === current) return;
      event.preventDefault();
      scrollTo(next);
    };
    element.addEventListener("wheel", wheel, { passive: false });
    element.addEventListener("pointerdown", stop, { passive: true });
    element.addEventListener("touchstart", stop, { passive: true });
    return () => {
      stop();
      element.removeEventListener("wheel", wheel);
      element.removeEventListener("pointerdown", stop);
      element.removeEventListener("touchstart", stop);
    };
  }, [target, scrollTo, stop]);

  return scrollTo;
}
