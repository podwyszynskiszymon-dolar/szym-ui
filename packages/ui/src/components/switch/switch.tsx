"use client";

import { Switch as BaseSwitch } from "@base-ui/react/switch";
import type { ComponentProps } from "react";
import { focusRing } from "../../lib/recipes";
import { mergeClass } from "../../lib/utils";

export type SwitchProps = Omit<ComponentProps<typeof BaseSwitch.Root>, "children">;

export function Switch({ className, ...props }: SwitchProps) {
  return (
    <BaseSwitch.Root
      {...props}
      className={mergeClass(
        `inline-flex h-9 w-15 shrink-0 cursor-pointer items-center rounded-full bg-track px-[3px] shadow-mini-inset transition-colors duration-200 motion-reduce:transition-none data-checked:bg-primary data-disabled:cursor-not-allowed data-disabled:opacity-50 ${focusRing}`,
        className,
      )}
    >
      <BaseSwitch.Thumb className="block size-[30px] rounded-full bg-thumb shadow-mini transition-transform duration-200 motion-reduce:transition-none data-checked:translate-x-6 data-checked:bg-background" />
    </BaseSwitch.Root>
  );
}
