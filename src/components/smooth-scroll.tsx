"use client";

import { gsap } from "gsap";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";
import { type ReactNode, useLayoutEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, ScrollSmoother);

export function SmoothScroll({ children }: { children: ReactNode }) {
  const wrapper = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  // biome-ignore lint/correctness/useExhaustiveDependencies: Recreate the smoother when route content changes.
  useLayoutEffect(() => {
    const media = gsap.matchMedia();
    media.add(
      "(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)",
      () => {
        if (!wrapper.current || !content.current) return;
        const smoother = ScrollSmoother.create({
          wrapper: wrapper.current,
          content: content.current,
          smooth: 0.65,
          smoothTouch: false,
          effects: false,
          normalizeScroll: false,
        });
        let frame = 0;
        const observer = new ResizeObserver(() => {
          cancelAnimationFrame(frame);
          frame = requestAnimationFrame(() => ScrollTrigger.refresh());
        });
        observer.observe(content.current);
        return () => {
          observer.disconnect();
          cancelAnimationFrame(frame);
          smoother.kill();
        };
      },
    );
    return () => media.revert();
  }, [pathname]);

  return (
    <div ref={wrapper} className="smooth-wrapper">
      <div ref={content} id="main-content" className="site-content">
        {children}
      </div>
    </div>
  );
}
