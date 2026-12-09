"use client";

import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Image, { type StaticImageData } from "next/image";
import { Dialog } from "radix-ui";
import {
  type CSSProperties,
  type ReactNode,
  type TransitionEvent,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  playInterfaceSound,
  prepareInterfaceSound,
} from "@/lib/interface-sound";

export type ProjectSlide = { title: string; caption?: string } & (
  | { image: StaticImageData | string; alt: string; presentation?: "app-icon" }
  | { video: ReactNode }
);

type Thumbnail = { src: string; ratio: number };
type SlideState = {
  current: number;
  target: number;
  outgoing: readonly number[];
  loaded: ReadonlyMap<number, Thumbnail | null>;
};

function displaySlide(slide: SlideState, index: number): SlideState {
  return index === slide.current
    ? slide
    : {
        ...slide,
        current: index,
        outgoing: [
          ...slide.outgoing.filter((item) => item !== index),
          slide.current,
        ],
      };
}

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
  const artwork = dialog.querySelector<HTMLElement>(
    `.project-image-layer[data-image-index="${dialog.dataset.imageIndex}"]`,
  );
  if (!width || !height || !artwork?.offsetWidth || !artwork.offsetHeight)
    return;

  // Offsets describe the centered layout before the animated transform.
  const x = left + width / 2 - (offsetLeft + offsetWidth / 2);
  const y = top + height / 2 - (offsetTop + offsetHeight / 2);
  dialog.style.setProperty(
    "--project-image-origin",
    `translate(${x}px, ${y}px) scale(${width / artwork.offsetWidth}, ${height / artwork.offsetHeight})`,
  );
}

export function ProjectWalkthrough({
  slides,
}: {
  slides: readonly [ProjectSlide, ...ProjectSlide[]];
}) {
  const [{ current, target, outgoing, loaded }, setSlide] =
    useState<SlideState>(() => ({
      current: 0,
      target: 0,
      outgoing: [],
      loaded: new Map(),
    }));
  const [imageOpen, setImageOpen] = useState(false);
  const previousSlide = useRef(current);
  const imageTrigger = useRef<HTMLButtonElement>(null);
  const imageDialog = useRef<HTMLDivElement>(null);
  const imageBackdrop = useRef<HTMLDivElement>(null);
  const active = slides[current];
  const warmNeighbors = "video" in active || loaded.has(current);
  const last = slides.length - 1;
  const imageSizes = slides.flatMap((slide, index) => {
    if (!("image" in slide)) return [];
    return typeof slide.image === "string"
      ? [{ index, width: 1600, ratio: 16 / 9 }]
      : [
          {
            index,
            width: slide.image.width,
            ratio: slide.image.width / slide.image.height,
          },
        ];
  });
  const images = imageSizes.map(({ index }) => index);
  const imageIndex = images.indexOf(current);
  const reducedMotion = useReducedMotion();
  const switchDuration = reducedMotion ? 0.13 : 0.32;

  useEffect(() => {
    const previous = previousSlide.current;
    previousSlide.current = current;
    if (current !== previous)
      playInterfaceSound(current > previous ? "stepForward" : "stepBack");
  }, [current]);

  useEffect(() => {
    if (outgoing.length === 0) return;
    // A quick reversal can cancel the opacity transition before it ends.
    const retire = window.setTimeout(
      () => {
        setSlide((slide) =>
          slide.outgoing === outgoing ? { ...slide, outgoing: [] } : slide,
        );
      },
      switchDuration * 1000 + 50,
    );

    return () => window.clearTimeout(retire);
  }, [outgoing, switchDuration]);

  const prepareImageDialog = useCallback((dialog: HTMLDivElement | null) => {
    imageDialog.current = dialog;
    const thumbnail = imageTrigger.current?.querySelector("img");
    if (dialog && thumbnail)
      positionImageOrigin(dialog, thumbnail.getBoundingClientRect());
  }, []);

  function changeImageOpen(open: boolean) {
    if (open === imageOpen) return;
    playInterfaceSound(open ? "zoomIn" : "zoomOut");
    if (imageOpen && !open) {
      setSlide((slide) => ({ ...slide, target: slide.current }));
      const dialog = imageDialog.current;
      const backdrop = imageBackdrop.current;
      const trigger = imageTrigger.current;
      const thumbnail = trigger?.querySelector("img");
      const dismiss = dialog?.querySelector(".project-image-dismiss");
      if (dialog && dismiss && trigger && thumbnail) {
        dialog.style.setProperty(
          "--project-image-exit-start",
          getComputedStyle(dismiss).transform,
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

  function selectSlide(getIndex: (target: number) => number | undefined) {
    const requested = getIndex(target);
    if (requested !== undefined && requested !== target)
      void prepareInterfaceSound();
    setSlide((slide) => {
      const index = getIndex(slide.target);
      if (index === undefined || index === slide.target) return slide;

      const next = { ...slide, target: index };
      // Keep showing the previous media until the requested image is decoded.
      const isMounted =
        Math.abs(index - slide.current) <= 1 || slide.outgoing.includes(index);
      return "video" in slides[index] || (isMounted && slide.loaded.has(index))
        ? displaySlide(next, index)
        : next;
    });
  }

  function move(direction: -1 | 1) {
    selectSlide((index) => Math.min(last, Math.max(0, index + direction)));
  }

  function moveImage(direction: -1 | 1) {
    if (imageOpen)
      selectSlide((index) => images[images.indexOf(index) + direction]);
  }

  function finishImage(index: number, thumbnail: Thumbnail | null) {
    setSlide((slide) => {
      const cached = slide.loaded.get(index);
      const next =
        cached?.src === thumbnail?.src && slide.loaded.has(index)
          ? slide
          : { ...slide, loaded: new Map(slide.loaded).set(index, thumbnail) };
      return slide.target === index ? displaySlide(next, index) : next;
    });
  }

  function finishMediaExit(event: TransitionEvent<HTMLDivElement>) {
    if (
      event.propertyName !== "opacity" ||
      !(event.target instanceof HTMLElement)
    )
      return;
    const { slideIndex } = event.target.dataset;
    if (slideIndex === undefined) return;
    const index = Number(slideIndex);
    setSlide((slide) =>
      slide.outgoing.includes(index)
        ? {
            ...slide,
            outgoing: slide.outgoing.filter((item) => item !== index),
          }
        : slide,
    );
  }

  const thumbnail = loaded.get(current);
  const imageSize = imageSizes[imageIndex];
  const imageRatio =
    "image" in active && typeof active.image === "string"
      ? (thumbnail?.ratio ?? imageSize?.ratio)
      : imageSize?.ratio;

  return (
    <figure
      className="project-walkthrough"
      aria-label={last > 0 ? "Project walkthrough" : "Project preview"}
    >
      <div
        className="walkthrough-media"
        data-has-video={images.length < slides.length}
        data-transitioning={outgoing.length > 0}
        aria-busy={current !== target}
        onTransitionEnd={finishMediaExit}
      >
        {slides.map((slide, index) => {
          const isCurrent = index === current;
          const isOutgoing = outgoing.includes(index);
          const mediaState = {
            "data-slide-index": index,
            "data-current": isCurrent,
            "data-outgoing": isOutgoing,
            "data-side": index < current ? "before" : "after",
            inert: !isCurrent,
          };

          if ("video" in slide) {
            return isCurrent || isOutgoing ? (
              <div
                key={slide.title}
                className="walkthrough-video"
                {...mediaState}
              >
                {slide.video}
              </div>
            ) : null;
          }
          if (
            !isCurrent &&
            !isOutgoing &&
            index !== target &&
            (Math.abs(index - current) > 1 ||
              (!warmNeighbors && !loaded.has(index)))
          )
            return null;
          const src =
            typeof slide.image === "string" ? slide.image : slide.image.src;

          return (
            <button
              key={src}
              ref={isCurrent ? imageTrigger : undefined}
              type="button"
              className="walkthrough-image"
              data-presentation={slide.presentation}
              {...mediaState}
              aria-haspopup="dialog"
              aria-label={`Enlarge image: ${slide.alt}`}
              onClick={() => changeImageOpen(true)}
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
                fetchPriority={isCurrent || index === target ? "high" : "low"}
                onLoad={({ currentTarget: image }) => {
                  finishImage(index, {
                    src: image.currentSrc,
                    ratio: image.naturalWidth / image.naturalHeight,
                  });
                }}
                onError={() => finishImage(index, null)}
              />
            </button>
          );
        })}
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
              data-image-index={current}
              style={
                {
                  "--project-gallery-wide-ratio": Math.max(
                    ...imageSizes.map(({ ratio }) => ratio),
                  ),
                  "--project-gallery-tall-ratio": Math.min(
                    ...imageSizes.map(({ ratio }) => ratio),
                  ),
                  "--project-gallery-natural-width": `${Math.max(...imageSizes.map(({ width }) => width))}px`,
                } as CSSProperties
              }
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
                <AnimatePresence initial={false}>
                  <motion.span
                    key={current}
                    className="project-image-layer"
                    data-image-index={current}
                    data-presentation={active.presentation}
                    style={
                      {
                        "--project-image-ratio": imageRatio,
                        "--project-image-width": `${imageSize.width}px`,
                        "--project-image-thumbnail": thumbnail
                          ? `url("${thumbnail.src}")`
                          : "none",
                      } as CSSProperties
                    }
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{
                      duration: reducedMotion ? 0.13 : 0.2,
                      ease: [0.4, 0, 0.2, 1],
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
                      sizes="(max-width: 884px) calc(100vw - 24px), 860px"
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
