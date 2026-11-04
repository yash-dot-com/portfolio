"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  isValidElement,
  type ComponentProps,
  type ReactNode,
  useState,
} from "react";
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

function getText(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(getText).join(" ");
  if (isValidElement<{ children?: ReactNode }>(node)) {
    return getText(node.props.children);
  }
  return "";
}

function normalizeText(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, " ")
    .split(/\s+/)
    .map((word) =>
      word.length > 3 && word.endsWith("s") ? word.slice(0, -1) : word,
    )
    .join(" ")
    .trim();
}

function repeatsLinkText(value: string, linkText: string) {
  const content = normalizeText(value);
  const label = normalizeText(linkText);
  return Boolean(
    label &&
      (content === label ||
        ` ${content} `.includes(` ${label} `) ||
        ` ${label} `.includes(` ${content} `)),
  );
}

export function PreviewLink({
  children,
  onClick,
  onPointerEnter,
  onFocus,
  preview: enabled = true,
  previewKey,
  ...props
}: Props) {
  const [open, setOpen] = useState(false);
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
  const linkText = getText(children);
  const hideTitle = repeatsLinkText(preview.title, linkText);
  const hideDestination = repeatsLinkText(preview.destination, linkText);
  const destinationPath = href.startsWith("/")
    ? href.split(/[?#]/)[0]
    : href.startsWith("#")
      ? pathname
      : null;
  const canonical = (path: string | null) =>
    path === "/projects" ? "/work" : path;
  const samePage =
    destinationPath !== null &&
    canonical(destinationPath) === canonical(pathname);
  if (!enabled)
    return (
      <Link
        {...props}
        onClick={onClick}
        onPointerEnter={onPointerEnter}
        onFocus={onFocus}
      >
        {children}
      </Link>
    );
  return (
    <HoverCard
      openDelay={240}
      closeDelay={250}
      open={open}
      onOpenChange={setOpen}
    >
      <HoverCardTrigger asChild>
        <Link
          {...props}
          onPointerEnter={onPointerEnter}
          onFocus={onFocus}
          onClick={(event) => {
            setOpen(false);
            onClick?.(event);
          }}
        >
          {children}
        </Link>
      </HoverCardTrigger>
      <HoverCardContent
        side="bottom"
        align={rightAlignedPreview ? "end" : "start"}
        alignOffset={rightAlignedPreview ? -48 : 0}
        sideOffset={6}
        collisionPadding={16}
        className="link-preview"
      >
        {preview.links ? (
          <div className="link-preview-body">
            {!hideTitle && (
              <div className="link-preview-heading">
                <strong>{preview.title}</strong>
              </div>
            )}
            <p>{preview.description}</p>
            <nav className="contact-preview-links" aria-label="Contact me">
              {preview.links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  target={link.href.startsWith("https:") ? "_blank" : undefined}
                  rel={
                    link.href.startsWith("https:") ? "noreferrer" : undefined
                  }
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </div>
        ) : (
          <Link
            href={props.href}
            target={props.target}
            rel={props.rel}
            className="link-preview-card"
            aria-current={samePage ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {preview.image && (
              <div className="link-preview-image">
                <Image
                  src={preview.image}
                  alt=""
                  width={480}
                  height={270}
                  unoptimized
                />
              </div>
            )}
            <div className="link-preview-body">
              {(!hideTitle || samePage) && (
                <div className="link-preview-heading">
                  {!hideTitle && <strong>{preview.title}</strong>}
                  {samePage && (
                    <span className="current-page-label">this page</span>
                  )}
                </div>
              )}
              <p>{preview.description}</p>
              {preview.points && (
                <ul className="preview-points">
                  {preview.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              )}
              {!hideDestination && (
                <span className="link-preview-destination">
                  {preview.destination}
                </span>
              )}
            </div>
          </Link>
        )}
      </HoverCardContent>
    </HoverCard>
  );
}
