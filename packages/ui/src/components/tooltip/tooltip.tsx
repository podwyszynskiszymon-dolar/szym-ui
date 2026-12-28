"use client";

import { Tooltip } from "@base-ui/react/tooltip";
import type { ComponentProps } from "react";
import { popup, positioner } from "../../lib/recipes";
import { cn, mergeClass } from "../../lib/utils";

export const Root = Tooltip.Root;
/** Wrap a group of tooltips to share one open delay. */
export const Provider = Tooltip.Provider;
export const Trigger = Tooltip.Trigger;

type PositionerProps = ComponentProps<typeof Tooltip.Positioner>;

export interface ContentProps extends ComponentProps<typeof Tooltip.Popup> {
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
    <Tooltip.Portal>
      <Tooltip.Positioner
        className={positioner}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignOffset={alignOffset}
        anchor={anchor}
      >
        <Tooltip.Popup {...props} className={mergeClass(cn(popup, "max-w-[min(20rem,var(--available-width))] rounded-input px-3 py-2 text-sm font-medium"), className)} />
      </Tooltip.Positioner>
    </Tooltip.Portal>
  );
}
