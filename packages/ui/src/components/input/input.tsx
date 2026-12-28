"use client";

import { Input as BaseInput } from "@base-ui/react/input";
import type { ComponentProps } from "react";
import { fieldBox, focusRing } from "../../lib/recipes";
import { styled } from "../../lib/utils";

export type InputProps = ComponentProps<typeof BaseInput>;

export const Input = /* @__PURE__ */ styled(
  BaseInput,
  `h-input w-full px-4 text-base placeholder:text-muted-foreground sm:text-sm ${fieldBox} ${focusRing}`,
  "Input",
);
