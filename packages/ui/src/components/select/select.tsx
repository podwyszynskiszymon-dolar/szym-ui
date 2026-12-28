"use client";

import { Select } from "@base-ui/react/select";
import { Check, ChevronDown, ChevronsUpDown, ChevronUp } from "lucide-react";
import type { ComponentProps } from "react";
import { Glide } from "../../lib/motion";
import {
  fieldBox,
  focusRing,
  groupLabel,
  listItem,
  listSeparator,
  listPopup,
  positioner,
} from "../../lib/recipes";
import { cn, mergeClass, styled } from "../../lib/utils";

export const Root = Select.Root;
export const Value = /* @__PURE__ */ styled(
  Select.Value,
  "truncate data-placeholder:text-muted-foreground",
  "Select.Value",
);
export const Group = Select.Group;

export function Trigger({
  className,
  children,
  ...props
}: ComponentProps<typeof Select.Trigger>) {
  return (
    <Select.Trigger
      {...props}
      className={mergeClass(
        `inline-flex h-input w-full cursor-pointer select-none items-center justify-between gap-3 px-4 text-left text-sm ${fieldBox} ${focusRing}`,
        className,
      )}
    >
      {children}
      <Select.Icon className="text-muted-foreground">
        <ChevronsUpDown aria-hidden className="size-4" />
      </Select.Icon>
    </Select.Trigger>
  );
}

type PositionerProps = ComponentProps<typeof Select.Positioner>;

export interface ContentProps extends ComponentProps<typeof Select.Popup> {
  side?: PositionerProps["side"];
  align?: PositionerProps["align"];
  sideOffset?: PositionerProps["sideOffset"];
  /** Places the popup over the trigger so the selected item lines up with it. */
  alignItemWithTrigger?: boolean;
}

const scrollArrow =
  "sticky z-10 flex h-6 w-full items-center justify-center bg-background-alt text-muted-foreground";

export function Content({
  className,
  children,
  side,
  align = "start",
  sideOffset = 8,
  alignItemWithTrigger = false,
  ...props
}: ContentProps) {
  return (
    <Select.Portal>
      <Select.Positioner
        className={positioner}
        side={side}
        align={align}
        sideOffset={sideOffset}
        alignItemWithTrigger={alignItemWithTrigger}
      >
        <Select.Popup
          {...props}
          className={mergeClass(
            cn(
              listPopup,
              "max-h-[min(var(--available-height),24rem)] min-w-(--anchor-width)",
            ),
            className,
          )}
        >
          <Glide match="[data-highlighted]" cascadeItems />
          <Select.ScrollUpArrow className={cn(scrollArrow, "top-0")}>
            <ChevronUp aria-hidden className="size-4" />
          </Select.ScrollUpArrow>
          {children}
          <Select.ScrollDownArrow className={cn(scrollArrow, "bottom-0")}>
            <ChevronDown aria-hidden className="size-4" />
          </Select.ScrollDownArrow>
        </Select.Popup>
      </Select.Positioner>
    </Select.Portal>
  );
}

export function Item({
  className,
  children,
  ...props
}: ComponentProps<typeof Select.Item>) {
  return (
    <Select.Item {...props} className={mergeClass(listItem, className)}>
      <Select.ItemText className="flex flex-1 items-center gap-2">
        {children}
      </Select.ItemText>
      <Select.ItemIndicator>
        <Check aria-hidden className="size-4 text-primary-text" />
      </Select.ItemIndicator>
    </Select.Item>
  );
}

export const GroupLabel = /* @__PURE__ */ styled(
  Select.GroupLabel,
  groupLabel,
  "Select.GroupLabel",
);
export const Separator = /* @__PURE__ */ styled(
  Select.Separator,
  listSeparator,
  "Select.Separator",
);
