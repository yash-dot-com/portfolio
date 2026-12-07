"use client";

import { motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { PageLink } from "@/components/page-link";

const arrowHead = "M12 19C9.67 16.67 7.33 14.33 5 12C7.33 9.67 9.67 7.33 12 5";
const spinnerArc = "M12 20C7.58 20 4 16.42 4 12C4 7.58 7.58 4 12 4";
const easeOut = [0.22, 1, 0.36, 1] as const;
const morphTransition = { duration: 0.2, ease: [0.45, 0, 0.2, 1] } as const;

export function AnimatedBackLink({
  href,
  label,
  showLabel = false,
}: {
  href: string;
  label: string;
  showLabel?: boolean;
}) {
  const [navigating, setNavigating] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const size = showLabel ? 14 : 16;

  useEffect(() => () => clearTimeout(timer.current), []);

  return (
    <PageLink
      href={href}
      returnToPrevious
      className="back-link"
      aria-label={label}
      aria-busy={navigating || undefined}
      title={showLabel ? undefined : label}
      onNavigate={(event) => {
        if (timer.current !== undefined) {
          event.preventDefault();
          return;
        }
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;

        setNavigating(true);
        timer.current = setTimeout(() => {
          timer.current = undefined;
          setNavigating(false);
        }, 520);
      }}
    >
      <motion.svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        initial={false}
        animate={{ rotate: navigating ? 360 : 0 }}
        transition={
          navigating
            ? { delay: 0.1, duration: 0.42, ease: easeOut }
            : { duration: 0 }
        }
      >
        <motion.path
          initial={false}
          animate={{ d: navigating ? spinnerArc : arrowHead }}
          transition={morphTransition}
        />
        <motion.path
          d="M5 12H19"
          initial={false}
          animate={{ opacity: navigating ? 0 : 1 }}
          transition={{ duration: 0.14, ease: easeOut }}
        />
      </motion.svg>
      {showLabel && (
        <motion.span
          className="back-link-label"
          initial={false}
          animate={{
            opacity: navigating ? 0 : 1,
            width: navigating ? 0 : "auto",
          }}
          transition={{
            opacity: { duration: 0.14, ease: easeOut },
            width: { duration: 0.23, ease: easeOut },
          }}
        >
          <span>{label}</span>
        </motion.span>
      )}
    </PageLink>
  );
}
