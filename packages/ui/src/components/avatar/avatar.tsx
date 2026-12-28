"use client";

import { Avatar } from "@base-ui/react/avatar";
import { styled } from "../../lib/utils";

export const Root = /* @__PURE__ */ styled(
  Avatar.Root,
  "inline-flex size-12 shrink-0 select-none items-center justify-center overflow-hidden rounded-input border border-border bg-muted align-middle text-[17px] font-medium text-muted-foreground",
  "Avatar.Root",
);
export const Image = /* @__PURE__ */ styled(
  Avatar.Image,
  "size-full object-cover",
  "Avatar.Image",
);
export const Fallback = /* @__PURE__ */ styled(
  Avatar.Fallback,
  "flex size-full items-center justify-center uppercase",
  "Avatar.Fallback",
);
