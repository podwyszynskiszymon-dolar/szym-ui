"use client";

import { NavigationMenu } from "@base-ui/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { focusRing, popup, positioner } from "../../lib/recipes";
import { cn, mergeClass, styled } from "../../lib/utils";

/** Renders the menu bar plus the shared popup that every `Content` animates inside. */
export function Root({
  className,
  children,
  ...props
}: ComponentProps<typeof NavigationMenu.Root>) {
  return (
    <NavigationMenu.Root {...props} className={mergeClass("relative w-fit", className)}>
      {children}
      <NavigationMenu.Portal>
        <NavigationMenu.Positioner
          sideOffset={8}
          collisionPadding={12}
          className={cn(
            positioner,
            "h-(--positioner-height) w-(--positioner-width) max-w-(--available-width) transition-[top,left,right,bottom] duration-200 ease-out data-instant:transition-none motion-reduce:transition-none",
          )}
        >
          <NavigationMenu.Popup
            className={cn(
              popup,
              "h-(--popup-height) w-(--popup-width) max-w-full overflow-hidden rounded-card transition-[opacity,scale,width,height] duration-200",
            )}
          >
            <NavigationMenu.Viewport className="relative size-full overflow-hidden" />
          </NavigationMenu.Popup>
        </NavigationMenu.Positioner>
      </NavigationMenu.Portal>
    </NavigationMenu.Root>
  );
}

export const List = /* @__PURE__ */ styled(
  NavigationMenu.List,
  "relative flex list-none items-center gap-1",
  "NavigationMenu.List",
);
export const Item = NavigationMenu.Item;

const bar = `inline-flex h-10 cursor-pointer select-none items-center gap-1.5 rounded-item px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted motion-reduce:transition-none data-popup-open:bg-muted ${focusRing}`;

export function Trigger({
  className,
  children,
  ...props
}: ComponentProps<typeof NavigationMenu.Trigger>) {
  return (
    <NavigationMenu.Trigger {...props} className={mergeClass(bar, className)}>
      {children}
      <NavigationMenu.Icon className="transition-transform duration-200 data-popup-open:rotate-180 motion-reduce:transition-none">
        <ChevronDown aria-hidden className="size-3.5" />
      </NavigationMenu.Icon>
    </NavigationMenu.Trigger>
  );
}

export const Content = /* @__PURE__ */ styled(
  NavigationMenu.Content,
  "w-max max-w-[calc(100vw-2rem)] p-3 transition-[opacity,translate] duration-200 data-starting-style:opacity-0 data-ending-style:opacity-0 data-starting-style:data-[activation-direction=left]:-translate-x-1/2 data-starting-style:data-[activation-direction=right]:translate-x-1/2 data-ending-style:data-[activation-direction=left]:translate-x-1/2 data-ending-style:data-[activation-direction=right]:-translate-x-1/2 motion-reduce:transition-none",
  "NavigationMenu.Content",
);

export interface LinkProps extends ComponentProps<typeof NavigationMenu.Link> {
  /** `bar` matches the triggers. `card` is for links inside `Content`. */
  variant?: "bar" | "card";
}

export function Link({ className, variant = "bar", ...props }: LinkProps) {
  return (
    <NavigationMenu.Link
      {...props}
      className={mergeClass(
        variant === "bar"
          ? cn(bar, "data-active:bg-muted")
          : "block rounded-input p-3 text-sm outline-primary-text transition-colors hover:bg-muted focus-visible:outline-2 motion-reduce:transition-none data-active:bg-muted",
        className,
      )}
    />
  );
}
