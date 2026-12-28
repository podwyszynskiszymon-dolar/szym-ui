"use client";

import { Tabs } from "@base-ui/react/tabs";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/recipes";
import { mergeClass, styled } from "../../lib/utils";

export const Root = /* @__PURE__ */ styled(
  Tabs.Root,
  "data-[orientation=vertical]:flex data-[orientation=vertical]:gap-4",
  "Tabs.Root",
);

export function List({ className, children, ...props }: ComponentProps<typeof Tabs.List>) {
  return (
    <Tabs.List
      {...props}
      className={mergeClass(
        "relative z-0 flex gap-1 rounded-input bg-muted p-1 text-sm font-semibold shadow-mini-inset data-[orientation=vertical]:h-fit data-[orientation=vertical]:flex-col",
        className,
      )}
    >
      {children}
      <Tabs.Indicator className="absolute top-(--active-tab-top) left-(--active-tab-left) -z-1 h-(--active-tab-height) w-(--active-tab-width) rounded-item bg-background shadow-mini transition-[top,left,width,height] duration-300 ease-glide motion-reduce:transition-none" />
    </Tabs.List>
  );
}

export const Trigger = /* @__PURE__ */ styled(
  Tabs.Tab,
  `inline-flex h-8 flex-1 cursor-pointer select-none items-center justify-center gap-2 whitespace-nowrap rounded-item px-3 text-foreground-alt transition-colors hover:text-foreground motion-reduce:transition-none data-active:text-primary-text data-disabled:pointer-events-none data-disabled:opacity-50 ${focusRing}`,
  "Tabs.Trigger",
);
export const Content = /* @__PURE__ */ styled(
  Tabs.Panel,
  `rounded-mini pt-3 ${focusRing}`,
  "Tabs.Content",
);
