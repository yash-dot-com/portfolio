"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HoverCard as HoverCardPrimitive } from "radix-ui";
import type * as React from "react";

import { cn } from "@/lib/utils";

function HoverCard({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>) {
  return <HoverCardPrimitive.Root data-slot="hover-card" {...props} />;
}

function HoverCardTrigger({
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger>) {
  return (
    <HoverCardPrimitive.Trigger data-slot="hover-card-trigger" {...props} />
  );
}

function HoverCardContent({
  open,
  children,
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: Omit<
  React.ComponentProps<typeof HoverCardPrimitive.Content>,
  "asChild" | "forceMount"
> & { open: boolean }) {
  const reducedMotion = useReducedMotion();

  return (
    <AnimatePresence>
      {open && (
        <HoverCardPrimitive.Portal forceMount>
          <HoverCardPrimitive.Content
            {...props}
            asChild
            data-slot="hover-card-content"
            align={align}
            sideOffset={sideOffset}
            className={cn(
              "z-50 w-64 origin-(--radix-hover-card-content-transform-origin) rounded-lg bg-popover p-4 text-sm text-popover-foreground shadow-md ring-1 ring-foreground/10 outline-hidden data-closed:pointer-events-none",
              className,
            )}
          >
            <motion.div
              initial={
                reducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 6, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{
                opacity: 0,
                y: reducedMotion ? 0 : 3,
                scale: reducedMotion ? 1 : 0.985,
                transition: { duration: 0.14, ease: "easeOut" },
              }}
              transition={{
                type: "spring",
                stiffness: 380,
                damping: 34,
                mass: 0.8,
                opacity: {
                  duration: reducedMotion ? 0.08 : 0.17,
                  ease: "easeOut",
                },
              }}
            >
              {children}
            </motion.div>
          </HoverCardPrimitive.Content>
        </HoverCardPrimitive.Portal>
      )}
    </AnimatePresence>
  );
}

export { HoverCard, HoverCardTrigger, HoverCardContent };
