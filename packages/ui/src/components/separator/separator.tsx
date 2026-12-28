"use client";

import { Separator as BaseSeparator } from "@base-ui/react/separator";
import type { ComponentProps } from "react";
import { styled } from "../../lib/utils";

export type SeparatorProps = ComponentProps<typeof BaseSeparator>;

export const Separator = /* @__PURE__ */ styled(
  BaseSeparator,
  "shrink-0 bg-border data-[orientation=horizontal]:h-px data-[orientation=horizontal]:w-full data-[orientation=vertical]:w-px data-[orientation=vertical]:self-stretch",
  "Separator",
);
