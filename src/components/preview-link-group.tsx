"use client";

import {
  autoUpdate,
  type ComputePositionConfig,
  computePosition,
  flip,
  offset,
  shift,
} from "@floating-ui/dom";
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useReducedMotion,
  useSpring,
} from "motion/react";
import {
  createContext,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";

type Preview = {
  id: string;
  anchor: HTMLElement;
  content: ReactNode;
};

export const PreviewLinkGroupContext = createContext<{
  activeId?: string;
  show: (preview: Preview, options?: { immediate?: boolean }) => void;
  scheduleClose: () => void;
  dismiss: () => void;
} | null>(null);

const positionSpring = { stiffness: 360, damping: 36, mass: 0.85 };
const placement: Partial<ComputePositionConfig> = {
  strategy: "fixed",
  placement: "bottom-end",
  middleware: [
    offset({ mainAxis: 6, alignmentAxis: -48 }),
    shift({ padding: 16, crossAxis: true }),
  ],
};
const narrowPlacement: Partial<ComputePositionConfig> = {
  strategy: "fixed",
  placement: "bottom",
  middleware: [offset(8), flip({ padding: 16 }), shift({ padding: 16 })],
};

function FloatingPreview({
  preview,
  hold,
  scheduleClose,
  dismiss,
}: {
  preview: Preview;
  hold: () => void;
  scheduleClose: () => void;
  dismiss: () => void;
}) {
  const floatingRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const positioned = useRef(false);
  const [visible, setVisible] = useState(false);
  const [targetHeight, setTargetHeight] = useState(0);
  const reducedMotion = useReducedMotion();
  const isPresent = useIsPresent();
  const x = useSpring(0, positionSpring);
  const y = useSpring(0, positionSpring);
  const height = useSpring(0, positionSpring);

  useLayoutEffect(() => {
    const floating = floatingRef.current;
    const content = contentRef.current;
    if (!floating || !content || !isPresent) return;
    let active = true;

    const measure = () => {
      const measuredHeight = content.offsetHeight + 2;
      if (reducedMotion || !positioned.current) {
        height.jump(measuredHeight);
      } else {
        height.set(measuredHeight);
      }
      setTargetHeight(measuredHeight);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(content);
    const narrowViewport = window.matchMedia("(max-width: 760px)");

    // Position against the new content's size while the visible card resizes.
    const stop = autoUpdate(
      preview.anchor,
      floating,
      () => {
        void computePosition(
          preview.anchor,
          floating,
          narrowViewport.matches ? narrowPlacement : placement,
        ).then((next) => {
          if (!active) return;
          if (reducedMotion || !positioned.current) {
            x.jump(next.x);
            y.jump(next.y);
          } else {
            x.set(next.x);
            y.set(next.y);
          }
          if (!positioned.current) {
            positioned.current = true;
            setVisible(true);
          }
        });
      },
      { animationFrame: true },
    );

    return () => {
      active = false;
      observer.disconnect();
      stop();
    };
  }, [height, isPresent, preview.anchor, reducedMotion, x, y]);

  useEffect(() => {
    if (!isPresent) return;
    const onPointerDown = (event: PointerEvent) => {
      if (
        event.target instanceof Node &&
        !floatingRef.current?.contains(event.target) &&
        !preview.anchor.contains(event.target)
      ) {
        dismiss();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [dismiss, isPresent, preview.anchor]);

  return (
    <motion.div
      ref={floatingRef}
      className="link-preview-position"
      style={{ x, y, height: targetHeight }}
      initial={{ opacity: 0 }}
      animate={{ opacity: visible ? 1 : 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.14, ease: "easeOut" }}
    >
      <motion.div
        className="link-preview link-preview-sliding"
        data-slot="hover-card-content"
        data-state={isPresent ? "open" : "closed"}
        inert={!isPresent || !visible}
        style={{ height }}
        onPointerEnter={hold}
        onPointerLeave={scheduleClose}
      >
        <div ref={contentRef} className="link-preview-contents">
          <AnimatePresence initial={false} mode="popLayout">
            <motion.div
              key={preview.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{
                opacity: 0,
                pointerEvents: "none",
                transition: { duration: reducedMotion ? 0 : 0.08 },
              }}
              transition={{
                duration: reducedMotion ? 0 : 0.14,
                ease: "easeOut",
              }}
            >
              {preview.content}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function PreviewLinkGroup({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const openTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);

  function hold() {
    clearTimeout(closeTimer.current);
  }

  function show(next: Preview, { immediate = false } = {}) {
    hold();
    clearTimeout(openTimer.current);
    if (preview || immediate) {
      setPreview(next);
    } else {
      openTimer.current = setTimeout(() => setPreview(next), 160);
    }
  }

  function scheduleClose() {
    clearTimeout(openTimer.current);
    hold();
    closeTimer.current = setTimeout(() => setPreview(null), 120);
  }

  function dismiss() {
    hold();
    clearTimeout(openTimer.current);
    setPreview(null);
  }

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        clearTimeout(openTimer.current);
        clearTimeout(closeTimer.current);
        setPreview(null);
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("keydown", onEscape);
      clearTimeout(openTimer.current);
      clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <PreviewLinkGroupContext.Provider
      value={{ activeId: preview?.id, show, scheduleClose, dismiss }}
    >
      <div className={className} onPointerLeave={scheduleClose}>
        {children}
      </div>
      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {preview && (
              <FloatingPreview
                preview={preview}
                hold={hold}
                scheduleClose={scheduleClose}
                dismiss={dismiss}
              />
            )}
          </AnimatePresence>,
          document.body,
        )}
    </PreviewLinkGroupContext.Provider>
  );
}
