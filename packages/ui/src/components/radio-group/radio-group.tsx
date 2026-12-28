"use client";

import { Radio } from "@base-ui/react/radio";
import { RadioGroup } from "@base-ui/react/radio-group";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/recipes";
import { mergeClass, styled } from "../../lib/utils";

export const Root = /* @__PURE__ */ styled(
  RadioGroup,
  "flex flex-col gap-3",
  "RadioGroup.Root",
);

export function Item({
  className,
  ...props
}: Omit<ComponentProps<typeof Radio.Root>, "children">) {
  return (
    <Radio.Root
      {...props}
      className={mergeClass(
        `inline-flex size-5 shrink-0 cursor-pointer items-center justify-center rounded-leaf border border-border-input bg-background transition-[border-width,border-color,scale] duration-300 ease-spring hover:border-border-input-hover active:not-data-disabled:scale-[0.85] motion-reduce:transition-none data-checked:border-6 data-checked:border-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 ${focusRing}`,
        className,
      )}
    />
  );
}
