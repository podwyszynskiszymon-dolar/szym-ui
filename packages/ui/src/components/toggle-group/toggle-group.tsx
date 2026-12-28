"use client";

import { Toggle } from "@base-ui/react/toggle";
import { ToggleGroup } from "@base-ui/react/toggle-group";
import { toggleItem } from "../../lib/recipes";
import { styled } from "../../lib/utils";

export const Root = /* @__PURE__ */ styled(
  ToggleGroup,
  "inline-flex h-input w-fit items-center gap-1 rounded-input border border-border bg-background-alt p-1 shadow-mini data-[orientation=vertical]:h-auto data-[orientation=vertical]:flex-col",
  "ToggleGroup.Root",
);
export const Item = /* @__PURE__ */ styled(
  Toggle,
  `h-full min-h-9 min-w-10 px-3 ${toggleItem}`,
  "ToggleGroup.Item",
);
