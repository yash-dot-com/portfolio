"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  type Variants,
} from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { Dialog } from "radix-ui";
import { type ReactNode, useCallback, useRef, useState } from "react";

export type ProjectSlide = { title: string; caption?: string } & (
  | { image: StaticImageData | string; alt: string }
  | { video: ReactNode }
);

const imageSwitch: Variants = {
  enter: (direction: number) => ({ opacity: 0, x: direction * 14 }),
  show: { opacity: 1, x: 0 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -14 }),
};

function WalkthroughControls({
  current,
  total,
  onMove,
  item = "slide",
}: {
  current: number;
  total: number;
  onMove: (direction: -1 | 1) => void;
  item?: "slide" | "image";
}) {
  return (
    <div className="walkthrough-controls">
      <span aria-hidden="true">
        <span className="walkthrough-count-width">
          {total} / {total}
        </span>
        <span>
          {current + 1} / {total}
        </span>
      </span>
      <button
        type="button"
        aria-label={`Previous ${item}`}
        aria-disabled={current === 0}
        onClick={() => onMove(-1)}
      >
        <ArrowLeft size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={`Next ${item}`}
        aria-disabled={current === total - 1}
        onClick={() => onMove(1)}
      >
        <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
      </button>
    </div>
  );
}

function positionImageOrigin(
  dialog: HTMLDivElement,
  {
    left,
    top,
    width,
    height,
  }: Pick<DOMRectReadOnly, "left" | "top" | "width" | "height">,
) {
  const { offsetLeft, offsetTop, offsetWidth, offsetHeight } = dialog;
  if (!width || !height || !offsetWidth || !offsetHeight) return;

  // Offsets describe the centered layout before the animated transform.
  const x = left + width / 2 - (offsetLeft + offsetWidth / 2);
  const y = top + height / 2 - (offsetTop + offsetHeight / 2);
  dialog.style.setProperty(
    "--project-image-origin",
    `translate(${x}px, ${y}px) scale(${width / offsetWidth}, ${height / offsetHeight})`,
  );
}

export function ProjectWalkthrough({
  slides,
}: {
  slides: readonly [ProjectSlide, ...ProjectSlide[]];
}) {
  const [{ current, direction }, setSlide] = useState({
    current: 0,
    direction: 1,
  });
  const [imageOpen, setImageOpen] = useState(false);
  const imageTrigger = useRef<HTMLButtonElement>(null);
  const imageDialog = useRef<HTMLDivElement>(null);
  const imageBackdrop = useRef<HTMLDivElement>(null);
  const active = slides[current];
  const last = slides.length - 1;
  const images = slides.flatMap((slide, index) =>
    "image" in slide ? [index] : [],
  );
  const imageIndex = images.indexOf(current);
  const reducedMotion = useReducedMotion();
  const switchDirection = reducedMotion ? 0 : direction;

  const prepareImageDialog = useCallback(
    (dialog: HTMLDivElement | null) => {
      imageDialog.current = dialog;
      const thumbnail = imageTrigger.current?.querySelector("img");
      if (!dialog || !thumbnail || !("image" in active)) return;

      const bounds = thumbnail.getBoundingClientRect();
      const { width, height } = bounds;
      dialog.style.setProperty(
        "--project-image-ratio",
        width && height ? String(width / height) : "",
      );
      const imageWidth =
        typeof active.image === "string" ? 1600 : active.image.width;
      dialog.style.setProperty("--project-image-width", `${imageWidth}px`);
      dialog
        .querySelector<HTMLElement>(`[data-project-slide="${current}"]`)
        ?.style.setProperty(
          "--project-image-thumbnail",
          thumbnail.complete && thumbnail.naturalWidth
            ? `url("${thumbnail.currentSrc}")`
            : "none",
        );
      positionImageOrigin(dialog, bounds);
    },
    [active, current],
  );

  function changeImageOpen(open: boolean) {
    if (imageOpen && !open) {
      const dialog = imageDialog.current;
      const backdrop = imageBackdrop.current;
      const trigger = imageTrigger.current;
      const thumbnail = trigger?.querySelector("img");
      if (dialog && trigger && thumbnail) {
        dialog.style.setProperty(
          "--project-image-exit-start",
          getComputedStyle(dialog).transform,
        );
        const { left, top } = trigger.getBoundingClientRect();
        positionImageOrigin(dialog, {
          left: left + thumbnail.offsetLeft,
          top: top + thumbnail.offsetTop,
          width: thumbnail.offsetWidth,
          height: thumbnail.offsetHeight,
        });
      }
      if (backdrop) {
        backdrop.style.setProperty(
          "--project-image-fade-start",
          getComputedStyle(backdrop).opacity,
        );
      }
    }
    setImageOpen(open);
  }

  function move(direction: -1 | 1) {
    setSlide((slide) => {
      const next = Math.min(last, Math.max(0, slide.current + direction));
      return next === slide.current ? slide : { current: next, direction };
    });
  }

  function moveImage(direction: -1 | 1) {
    if (!imageOpen) return;
    setSlide((slide) => {
      const next = images[images.indexOf(slide.current) + direction];
      return next === undefined ? slide : { current: next, direction };
    });
  }

  return (
    <figure
      className="project-walkthrough"
      aria-label={last > 0 ? "Project walkthrough" : "Project preview"}
    >
      <div
        className="walkthrough-media"
        data-has-video={images.length < slides.length}
      >
        {slides.map((slide, index) => {
          if ("video" in slide) return null;
          const src =
            typeof slide.image === "string" ? slide.image : slide.image.src;

          return (
            <button
              key={src}
              ref={index === current ? imageTrigger : undefined}
              type="button"
              className="walkthrough-image"
              data-current={index === current}
              data-side={index < current ? "before" : "after"}
              inert={index !== current}
              aria-haspopup="dialog"
              aria-label={`Enlarge image: ${slide.alt}`}
              onClick={() => setImageOpen(true)}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                width={typeof slide.image === "string" ? 1600 : undefined}
                height={typeof slide.image === "string" ? 900 : undefined}
                sizes="(max-width: 636px) calc(100vw - 48px), 588px"
                placeholder={
                  typeof slide.image !== "string" && slide.image.blurDataURL
                    ? "blur"
                    : "empty"
                }
                loading="eager"
                fetchPriority={index === 0 ? "high" : "low"}
              />
            </button>
          );
        })}
        {"video" in active && (
          <div className="walkthrough-video">{active.video}</div>
        )}
      </div>
      <figcaption className="walkthrough-caption">
        <div className="walkthrough-copy" aria-live="polite" aria-atomic="true">
          {last > 0 && (
            <span className="sr-only">
              Slide {current + 1} of {slides.length}
            </span>
          )}
          {slides.map(({ title, caption }, index) => (
            <div
              // biome-ignore lint/suspicious/noArrayIndexKey: The slide order is fixed for this walkthrough.
              key={index}
              aria-hidden={index !== current}
            >
              <h2>{title}</h2>
              {caption && <p>{caption}</p>}
            </div>
          ))}
        </div>
        {last > 0 && (
          <WalkthroughControls
            current={current}
            total={slides.length}
            onMove={move}
          />
        )}
      </figcaption>
      {"image" in active && (
        <Dialog.Root open={imageOpen} onOpenChange={changeImageOpen}>
          <Dialog.Portal>
            <Dialog.Overlay
              ref={imageBackdrop}
              className="project-image-backdrop"
            />
            <Dialog.Content
              ref={prepareImageDialog}
              className="project-image-dialog"
              aria-modal="true"
              onKeyDown={(event) => {
                if (
                  !imageOpen ||
                  event.altKey ||
                  event.ctrlKey ||
                  event.metaKey
                )
                  return;
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight")
                  return;
                event.preventDefault();
                moveImage(event.key === "ArrowLeft" ? -1 : 1);
              }}
              onOpenAutoFocus={(event) => {
                event.preventDefault();
                imageDialog.current?.focus({ preventScroll: true });
              }}
              onCloseAutoFocus={(event) => {
                event.preventDefault();
                imageTrigger.current?.focus({ preventScroll: true });
              }}
            >
              <Dialog.Title className="sr-only">{active.title}</Dialog.Title>
              <Dialog.Description
                className="sr-only"
                aria-live="polite"
                aria-atomic="true"
              >
                {images.length > 1 &&
                  `Image ${imageIndex + 1} of ${images.length}. `}
                {active.alt}
              </Dialog.Description>
              <Dialog.Close
                className="project-image-dismiss"
                aria-label="Close image"
              >
                <AnimatePresence initial={false} custom={switchDirection}>
                  <motion.span
                    key={current}
                    className="project-image-layer"
                    data-project-slide={current}
                    custom={switchDirection}
                    variants={imageSwitch}
                    initial="enter"
                    animate="show"
                    exit="exit"
                    transition={{
                      duration: reducedMotion ? 0 : 0.28,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Image
                      src={active.image}
                      alt=""
                      width={
                        typeof active.image === "string" ? 1600 : undefined
                      }
                      height={
                        typeof active.image === "string" ? 900 : undefined
                      }
                      unoptimized
                      onLoad={(event) => {
                        event.currentTarget.style.backgroundImage = "none";
                      }}
                    />
                  </motion.span>
                </AnimatePresence>
              </Dialog.Close>
              {images.length > 1 && (
                <div className="project-image-controls">
                  <WalkthroughControls
                    current={imageIndex}
                    total={images.length}
                    onMove={moveImage}
                    item="image"
                  />
                </div>
              )}
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      )}
    </figure>
  );
}
