"use client";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { type ComponentProps, useContext, useId, useState } from "react";
import { PageLink as Link } from "@/components/page-link";
import { PreviewLinkGroupContext } from "@/components/preview-link-group";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import { getLinkPreview } from "@/lib/link-previews";

type Props = ComponentProps<typeof Link> & {
  preview?: boolean;
  previewKey?: string;
};

const warmedPreviews = new Set<string>();

function warmPreview(image: ReturnType<typeof getLinkPreview>["image"]) {
  const src = typeof image === "string" ? image : image?.src;
  if (!src || warmedPreviews.has(src)) return;
  warmedPreviews.add(src);
  const preload = new window.Image();
  preload.fetchPriority = "low";
  preload.onerror = () => warmedPreviews.delete(src);
  preload.src = src;
}

function PreviewThumbnail({
  image,
}: {
  image: ComponentProps<typeof Image>["src"];
}) {
  const [ready, setReady] = useState(false);

  return (
    <div className="link-preview-image">
      <Image
        src={image}
        alt=""
        {...(typeof image === "string" ? { width: 480, height: 270 } : {})}
        className={ready ? "is-loaded" : undefined}
        loading="eager"
        onLoad={() => setReady(true)}
        unoptimized
      />
    </div>
  );
}

export function PreviewLink({
  children,
  onClick,
  onPointerEnter,
  onPointerLeave,
  onFocus,
  onBlur,
  preview: enabled = true,
  previewKey,
  ...props
}: Props) {
  const [open, setOpen] = useState(false);
  const group = useContext(PreviewLinkGroupContext);
  const previewId = useId();
  const pathname = usePathname();
  const href =
    typeof props.href === "string"
      ? props.href
      : `${props.href.pathname ?? "/"}${props.href.hash ?? ""}`;
  const preview = getLinkPreview(previewKey ?? href);
  const rightAlignedPreview =
    typeof props.className === "string" &&
    props.className
      .split(/\s+/)
      .some((className) => ["recent-entry", "work-row"].includes(className));
  const destinationPath = href.startsWith("/")
    ? href.split(/[?#]/)[0]
    : href.startsWith("#")
      ? pathname
      : null;
  const samePage = destinationPath === pathname;
  if (!enabled)
    return (
      <Link
        {...props}
        onClick={onClick}
        onPointerEnter={onPointerEnter}
        onPointerLeave={onPointerLeave}
        onFocus={onFocus}
        onBlur={onBlur}
      >
        {children}
      </Link>
    );
  const closePreview = group?.dismiss ?? (() => setOpen(false));
  const previewContent = (
    <Link
      href={props.href}
      tabIndex={-1}
      target={props.target}
      rel={props.rel}
      className="link-preview-card"
      aria-current={samePage ? "page" : undefined}
      onClick={closePreview}
    >
      {preview.image && <PreviewThumbnail image={preview.image} />}
      <p className="link-preview-description">{preview.description}</p>
    </Link>
  );

  if (group) {
    const show = (anchor: HTMLAnchorElement) => {
      warmPreview(preview.image);
      group.show({ id: previewId, anchor, content: previewContent });
    };
    return (
      <Link
        {...props}
        onPointerEnter={(event) => {
          onPointerEnter?.(event);
          if (!event.defaultPrevented && event.pointerType !== "touch") {
            show(event.currentTarget);
          }
        }}
        onPointerLeave={onPointerLeave}
        onFocus={(event) => {
          onFocus?.(event);
          if (!event.defaultPrevented) show(event.currentTarget);
        }}
        onBlur={(event) => {
          onBlur?.(event);
          group.scheduleClose();
        }}
        onClick={(event) => {
          group.dismiss();
          onClick?.(event);
        }}
      >
        {children}
      </Link>
    );
  }

  return (
    <HoverCard
      openDelay={160}
      closeDelay={120}
      open={open}
      onOpenChange={setOpen}
    >
      <HoverCardTrigger asChild>
        <Link
          {...props}
          onPointerEnter={(event) => {
            onPointerEnter?.(event);
            if (!event.defaultPrevented && event.pointerType !== "touch")
              warmPreview(preview.image);
          }}
          onPointerLeave={onPointerLeave}
          onFocus={(event) => {
            onFocus?.(event);
            if (!event.defaultPrevented) warmPreview(preview.image);
          }}
          onBlur={onBlur}
          onClick={(event) => {
            setOpen(false);
            onClick?.(event);
          }}
        >
          {children}
        </Link>
      </HoverCardTrigger>
      <HoverCardContent
        open={open}
        side="bottom"
        align={rightAlignedPreview ? "end" : "start"}
        alignOffset={rightAlignedPreview ? -48 : 0}
        sideOffset={6}
        collisionPadding={16}
        className="link-preview"
      >
        {previewContent}
      </HoverCardContent>
    </HoverCard>
  );
}
