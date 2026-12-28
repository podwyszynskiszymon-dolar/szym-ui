"use client";

import { Popover } from "@base-ui/react/popover";
import type { ComponentProps } from "react";
import { popup, positioner } from "../../lib/recipes";
import { cn, mergeClass, styled } from "../../lib/utils";

export const Root = Popover.Root;
export const Trigger = Popover.Trigger;
export const Close = Popover.Close;
export const Title = /* @__PURE__ */ styled(
  Popover.Title,
  "font-semibold tracking-tight",
  "Popover.Title",
);
export const Description = /* @__PURE__ */ styled(
  Popover.Description,
  "mt-1 text-sm text-foreground-alt",
  "Popover.Description",
);

type PositionerProps = ComponentProps<typeof Popover.Positioner>;

export interface ContentProps extends ComponentProps<typeof Popover.Popup> {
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
    <Popover.Portal>
      <Popover.Positioner
        className={positioner}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
      >
        <Popover.Popup {...props} className={mergeClass(cn(popup, "max-w-(--available-width) rounded-card p-4"), className)} />
      </Popover.Positioner>
    </Popover.Portal>
  );
}
