"use client";

import { type FocusEvent, type PointerEvent, useContext, useId } from "react";
import { PreviewLinkGroupContext } from "@/components/preview-link-group";
import { Badge } from "@/components/ui/badge";

export function MilestonePreview({
  title,
  badge,
  description,
  href,
}: {
  title: string;
  badge: string;
  description: string;
  href?: string;
}) {
  const group = useContext(PreviewLinkGroupContext);
  const id = useId();
  const expanded = group?.activeId === id;

  function show(anchor: HTMLElement, immediate = false) {
    group?.show(
      {
        id,
        anchor,
        content: <p className="link-preview-description">{description}</p>,
      },
      { immediate },
    );
  }

  const triggerProps = {
    className: "milestone milestone-preview-trigger",
    "aria-description": description,
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      if (event.pointerType !== "touch") show(event.currentTarget);
    },
    onFocus: (event: FocusEvent<HTMLElement>) => show(event.currentTarget),
    onBlur: group?.scheduleClose,
  };
  const row = (
    <>
      <span>{title}</span>
      <span className="row-rule" aria-hidden="true" />
      <Badge variant="secondary">{badge}</Badge>
    </>
  );

  return (
    <h3 className="milestone-preview-heading">
      {href ? (
        <a
          {...triggerProps}
          href={href}
          target="_blank"
          rel="noreferrer"
          onClick={group?.dismiss}
        >
          {row}
        </a>
      ) : (
        <button
          {...triggerProps}
          type="button"
          aria-expanded={expanded}
          onClick={(event) => {
            if (expanded) group?.dismiss();
            else show(event.currentTarget, true);
          }}
        >
          {row}
        </button>
      )}
    </h3>
  );
}
