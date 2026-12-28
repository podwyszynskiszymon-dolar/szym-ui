"use client";

import { PreviewCard } from "@base-ui/react/preview-card";
import type { ComponentProps } from "react";
import { popup, positioner } from "../../lib/recipes";
import { cn, mergeClass, styled } from "../../lib/utils";

export const Root = PreviewCard.Root;
export const Trigger = /* @__PURE__ */ styled(
  PreviewCard.Trigger,
  "rounded-mini underline-offset-4 outline-offset-2 outline-primary-text hover:underline focus-visible:outline-2",
  "LinkPreview.Trigger",
);

type PositionerProps = ComponentProps<typeof PreviewCard.Positioner>;

export interface ContentProps extends ComponentProps<typeof PreviewCard.Popup> {
  side?: PositionerProps["side"];
  align?: PositionerProps["align"];
  sideOffset?: PositionerProps["sideOffset"];
  alignOffset?: PositionerProps["alignOffset"];
  /** Element to position against instead of the trigger. */
  anchor?: PositionerProps["anchor"];
}

export function Content({
  className,
  side,
  align,
  sideOffset = 8,
  alignOffset,
  anchor,
  ...props
}: ContentProps) {
  return (
    <PreviewCard.Portal>
      <PreviewCard.Positioner
        className={positioner}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
      >
        <PreviewCard.Popup {...props} className={mergeClass(cn(popup, "w-80 max-w-(--available-width) rounded-card p-4"), className)} />
      </PreviewCard.Positioner>
    </PreviewCard.Portal>
  );
}
