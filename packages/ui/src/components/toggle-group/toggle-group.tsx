"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import type { ComponentProps } from "react";
import { Glide } from "../../lib/motion";
import { toggleItem } from "../../lib/recipes";
import { mergeClass, styled } from "../../lib/utils";

export function Root<Value extends string>({
  className,
  children,
  ...props
}: ComponentProps<typeof ToggleGroup<Value>>) {
  return (
    <ToggleGroup
      {...props}
      className={mergeClass(
        "relative isolate inline-flex h-input w-fit items-center gap-1 rounded-input border border-border bg-background-alt p-1 shadow-mini data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col",
        className,
      )}
    >
      <Glide match="[data-pressed]" className="duration-300" />
      {children}
    </ToggleGroup>
  );
}

export const Item = /* @__PURE__ */ styled(
  Toggle,
  `h-full min-h-9 min-w-10 px-3 ${toggleItem}`,
  "ToggleGroup.Item",
);
