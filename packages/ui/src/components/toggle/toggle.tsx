"use client";

import { Toggle as BaseToggle } from "@base-ui/react/toggle";
import type { ComponentProps } from "react";
import { toggleItem } from "../../lib/recipes";
import { styled } from "../../lib/utils";

export type ToggleProps = ComponentProps<typeof BaseToggle>;

export const Toggle = /* @__PURE__ */ styled(
  BaseToggle,
  `h-input-sm min-w-input-sm px-3 ${toggleItem}`,
  "Toggle",
);
