"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup as BaseToggleGroup } from "@base-ui/react/toggle-group";
import { Toolbar } from "@base-ui/react/toolbar";
import type { ComponentProps } from "react";
import { Glide } from "../../lib/motion";
import { toggleItem } from "../../lib/recipes";
import { mergeClass, styled } from "../../lib/utils";

export const Root = /* @__PURE__ */ styled(
  Toolbar.Root,
  "flex min-h-input w-fit items-center gap-1 rounded-card-sm border border-border bg-background-alt p-1 shadow-mini data-[orientation=vertical]:flex-col",
  "Toolbar.Root",
);
export const Button = /* @__PURE__ */ styled(
  Toolbar.Button,
  `h-9 min-w-9 px-2.5 ${toggleItem}`,
  "Toolbar.Button",
);
export const Link = /* @__PURE__ */ styled(
  Toolbar.Link,
  `h-9 px-2.5 ${toggleItem}`,
  "Toolbar.Link",
);
export const Group = /* @__PURE__ */ styled(
  Toolbar.Group,
  "flex items-center gap-1",
  "Toolbar.Group",
);
export const Separator = /* @__PURE__ */ styled(
  Toolbar.Separator,
  "bg-border data-[orientation=vertical]:mx-1 data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch data-[orientation=horizontal]:my-1 data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full",
  "Toolbar.Separator",
);
export function ToggleGroup<Value extends string>({
  className,
  children,
  ...props
}: ComponentProps<typeof BaseToggleGroup<Value>>) {
  return (
    <BaseToggleGroup
      {...props}
      className={mergeClass(
        "relative isolate flex items-center gap-1",
        className,
      )}
    >
      <Glide match="[data-pressed]" className="duration-300" />
      {children}
    </BaseToggleGroup>
  );
}

/** Toggle button that takes part in the toolbar's arrow-key navigation. */
export function ToggleItem({ className, ...props }: ComponentProps<typeof Toggle>) {
  return (
    <Toolbar.Button
      disabled={props.disabled}
      render={
        <Toggle {...props} className={mergeClass(`h-9 min-w-9 px-2.5 ${toggleItem}`, className)} />
      }
    />
  );
}
