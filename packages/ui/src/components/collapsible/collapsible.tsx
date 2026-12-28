"use client";

import { Collapsible } from "@base-ui/react/collapsible";
import { focusRing } from "../../lib/recipes";
import { styled } from "../../lib/utils";

export const Root = Collapsible.Root;
export const Trigger = /* @__PURE__ */ styled(
  Collapsible.Trigger,
  `cursor-pointer rounded-item data-disabled:cursor-not-allowed data-disabled:opacity-50 ${focusRing}`,
  "Collapsible.Trigger",
);
export const Content = /* @__PURE__ */ styled(
  Collapsible.Panel,
  "h-(--collapsible-panel-height) overflow-hidden transition-[height] duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none",
  "Collapsible.Content",
);
